const mysql = require('mysql2');
const timeFormatter = require('../utils/time.util');

// INIT MYSQL CONNECTION
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'ast.iot',
    password: '123456',
    database: 'project.iot.esp8266_dht11',
    dateStrings: ['DATETIME']
});

// CHECK CONNECTION
connection.connect(error => {
    if (error) {
        console.error('Connect error:', error);
    } else {
        console.log('Connected to MySQL');
    }
});

// EXPORT MYSQL CONNECTION SERVICES
const Connection = {
    // Used to insert data into the database from MQTT messages
    insertData: (table, data, result) => {
        const query = 'INSERT INTO ' + table + ' SET ?';
        connection.query(query, data, (err, res) => {
            if (err) {
                console.log('err:', err)
                result(null);
            } else {
                result(table + " : " + res.insertId);
            }
        });
    },

    // Used to get some information about the data in the database
    // numData: number of data
    // numPage: number of pages (30 data per page)
    // startTime: the earliest time of the data
    // endTime: the latest time of the data
    getInfo: (table, result) => {
        const query = `
            SELECT
                COUNT(*) AS numData,
                CEIL(COUNT(*)/30) AS numPage,
                MIN(CONVERT_TZ(time, '+00:00', '+00:00')) AS startTime,
                MAX(CONVERT_TZ(time, '+00:00', '+00:00')) AS endTime
            FROM
        ` + table;
        // get table info from database
        // data: { numData, numPage, startTime, endTime }
        connection.query(query, (err, data) => {
            if (err) {
                console.log('err:', err)
                result(null);
            } else {
                result(data[0]);
            }
        });
    },

    // Used to get all data from the database
    getAll: (table, result) => {
        const query = `SELECT *, CONVERT_TZ(time, '+00:00', '+00:00') AS time FROM ` + table;
        connection.query(query, (err, data) => {
            if (err) {
                console.log('err:', err)
                result(null);
            } else {
                result(data);
            }
        });
    },

    // Used to get data from a specific page
    getPage: (table, page, result) => {
        // Example: page = 1 => id >= 1, page = 2 => id >= 31
        const query = `
            SELECT *, CONVERT_TZ(time, '+00:00', '+00:00') AS time
            FROM ${table}
            WHERE id >= ${(parseInt(page) - 1) * 30 + 1}
            LIMIT 30
        `;
        connection.query(query, (err, data) => {
            if (err) {
                console.log('err:', err)
                result(null);
            } else {
                result(data);
            }
        });
    },

    getSearch: (table, type, search, page, action, result) => {
        // If type is time, subData will be the data that contains the 'search' string
        // If type is not time, subData will be the data that equals the 'search' string
        const query = `
            SELECT *, CONVERT_TZ(time, '+00:00', '+00:00') AS time FROM (
                SELECT * FROM ${table}
                WHERE
                    ${type} LIKE ${type === "time" ? "'%" + search + "%'" : "'" + search + "'"}
                ORDER BY
                    id ${action}
                LIMIT ${(page - 1) * 30}, 30
            ) as subData
            ORDER BY id ASC
        `;
        connection.query(query, (err, data) => {
            if (err) {
                console.log('err:', err)
                result(null);
            } else {
                result(data);
            }
        });
    },

    getSearchInfo: (table, type, search, result) => {
        // Columns filtered by type and search
        // If type is time, the data will contain the 'search' string
        // If type is not time, the data will equal the 'search' string
        const query = `
            SELECT COUNT(*) as numData, CEIL(COUNT(*)/30) as numPage
            FROM ${table}
            WHERE
                ${type} LIKE ${type === "time" ? "'%" + search + "%'" : search}
        `;
        connection.query(query, (err, data) => {
            if (err) {
                console.log('err:', err)
                result(null);
            } else {
                result(data[0]);
            }
        });
    },

    getSort: (table, value, type, page, result) => {
        const query = `
            SELECT *, CONVERT_TZ(time, '+00:00', '+00:00') AS time FROM (
                SELECT * FROM ${table}
                ORDER BY
                    ${value} ${type}
                LIMIT ${(page - 1) * 30}, 30
            ) as subData
            ORDER BY ${value} ${type}
        `;
        connection.query(query, (err, sensor) => {
            if (err) {
                console.log('err:', err)
                result(null);
            } else {
                result(sensor);
            };
        });
    },

    getTimeData: (table, timeStart, timeEnd, result) => {
        timeStart = timeFormatter(timeStart);
        timeEnd = timeFormatter(timeEnd);

        const query = `
            SELECT *, CONVERT_TZ(time, '+00:00', '+00:00') AS time
            FROM ${table}
            WHERE time >= '${timeStart}' and time <= '${timeEnd}'
            LIMIT 30
        `
        connection.query(query, (err, data) => {
            if (err) {
                console.log('err:', err)
                result(null);
            } else {
                result(data);
            }
        });
    },

    getTimeInfo: (table, timeStart, timeEnd, result) => {
        timeStart = timeFormatter(timeStart);
        timeEnd = timeFormatter(timeEnd);

        const query = `
            SELECT
                COUNT(*) AS numData,
                CEIL(COUNT(*)/30) AS numPage,
                MIN(CONVERT_TZ(time, '+00:00', '+00:00')) AS startTime,
                MAX(CONVERT_TZ(time, '+00:00', '+00:00')) AS endTime
            FROM ${table}
            WHERE
                time >= '${timeStart}' and time <= '${timeEnd}'
            LIMIT 30
        `
        connection.query(query, (err, data) => {
            if (err) {
                console.log('err:', err)
                result(null);
            } else {
                result(data[0]);
            }
        });
    }
};

module.exports = Connection;