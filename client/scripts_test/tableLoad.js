import elements from "./elements.js";
import utils from "./utils.js";

const {
    rowSensorTable,
    rowActionTable,
    columnSensorTable,
    columnActionTable,
    inputSDTAction,
    inputEDTAction,
    btnSDSensor,
    btnSUSensor,
    selectPageSensor,
    selectPageAction,
    btnBackPageAction,
    btnBackPageSensor,
    btnNextPageAction,
    btnNextPageSensor,
} = elements;

const {
    callAPI,
    showPanel,
    datetimePicker,
    formatTimeTable,
} = utils;

// CONFIG VARIABLES
const DEFAULT_ROW = 30;
let sortType = "ASC";
let timeSensor = { timeStart: "", timeEnd: "" };
let timeActionCheck = { timeStart: "", timeEnd: "" };
// For search sensor button
let preInputSensor = "";
let preSelectSearchSensor = selectSearch.value;
let search = false;
let firstSearch = true;

// Table Interaction Services
const addRowTable = (table, data) => {
    const newRow = table.insertRow();
    data.forEach((e) => {
        newRow.insertCell().textContent = e;
    });
}
const clearRowTable = (table) => {
    for (let i = 0; i < table.children.length; i) {
        table.deleteRow(i);
    }
}
const blankRowTable = (table, column, lengthRow) => {
    const lengthColumn = column.length;
    if (lengthRow <= DEFAULT_ROW) {
        for (let i = 0; i < DEFAULT_ROW - lengthRow; i++) {
            addRowTable(table, Array(lengthColumn).fill(""));
        }
    }
}
const drawTable = (table, column, data) => {
    clearRowTable(table);
    if (data) {
        data.forEach((e) => {
            addRowTable(table, Object.values(e));
        });
    }
    blankRowTable(table, column, data ? data.length : 0);
}
const searchSensorData = (page, sort) => {
    let urlSearch = `http://localhost:3000/api/sensor/search/type=${selectSearch.value}&search=${inputSSensor.value}&page=${page}&sort=${sort}`;
    callAPI(urlSearch, (data) => {
        drawTable(rowSensorTable, columnSensorTable, data.getPage);
        if (search) {
            pageSelect(selectPageSensor, data.length.numPage);
            search = false;
        }
    });
}
const sortDataSensor = (value, type, page) => {
    let urlSort = `http://localhost:3000/api/sensor/sort/value=${value}&type=${type}&page=${page}`;
    callAPI(urlSort, (data) => {
        drawTable(rowSensorTable, columnSensorTable, data);
    });
}
const defaultPage = (type, table, column, inputSDTElement, inputEDTElement, pageElement) => {
    callAPI(`http://localhost:3000/api/${type}/data/page=1`, (data) => {
        drawTable(table, column, data.getPage);
        datetimePicker(inputSDTElement, formatTimeTable(data.getInfo.startTime));
        datetimePicker(inputEDTElement, formatTimeTable(data.getInfo.endTime));
        pageSelect(pageElement, data.getInfo.numPage);
    });
    if (type === "action") {
        btnBackPageAction.disabled = true;
    }
    else if (type === "sensor") {
        btnBackPageSensor.disabled = true;
    }
}
const btnGetPage = (pageType, action, btnBack, btnNext) => {
    let currentPage = parseInt(pageType.value.trim());
    if (action == 0) {
        btnBack.disabled = (currentPage == 1) ? true : false;
        btnNext.disabled = (currentPage == pageType.options.length) ? true : false;
    }
    else {
        currentPage = ((action == -1) ? currentPage - 1 : currentPage + 1);
        if (currentPage == ((action == -1) ? 1 : pageType.options.length)) {
            (action == -1) ? btnBack.disabled = true : btnNext.disabled = true;
        }
        pageType.selectedIndex = currentPage - 1;
        (action == -1) ? btnNext.disabled = false : btnBack.disabled = false;
    }
    if (pageType.id.includes("Sensor")) {
        if (inputSSensor.value) {
            searchSensorData(currentPage, "ASC");
        } else {
            if (sortType == "ASC") {
                sortDataSensor(selectSensor.value, sortType, currentPage);
            } else if (sortType == "DESC") {
                sortDataSensor(selectSensor.value, sortType, currentPage);
            }
            else {
                getPage('sensor', rowSensorTable, columnSensorTable, currentPage);
            }
        }
    }
    else if (pageType.id.includes("Action")) {
        getPage('action', rowActionTable, columnActionTable, currentPage);
    }
}
const pageSelect = (page, numPage) => {
    while (page.firstChild) {
        page.removeChild(page.firstChild);
    }
    for (let i = 1; i <= numPage; i++) {
        var option = document.createElement("option");
        option.value = i.toString();
        option.text = i;
        page.add(option);
    }
    if (numPage == 1) {
        if (page.id.includes("Action")) {
            btnBackPageAction.disabled = true;
            btnNextPageAction.disabled = true;
        }
        if (page.id.includes('Sensor')) {
            btnBackPageSensor.disabled = true;
            btnNextPageSensor.disabled = true;
        }
    }
    else {
        btnNextPageSensor.disabled = false;
        btnNextPageAction.disabled = false;
    }
}
const getPage = (type, table, column, page) => {
    callAPI(`http://localhost:3000/api/${type}/data/page=${page}`, (data) => {
        drawTable(table, column, data.getPage);
    });
};

// IMPLEMENT EVENT LISTENERS {
document.addEventListener("DOMContentLoaded", () => {
    showPanel(2);
    defaultPage("sensor", rowSensorTable, columnSensorTable, inputSDTSensor, inputEDTSensor, selectPageSensor);
    defaultPage("action", rowActionTable, columnActionTable, inputSDTAction, inputEDTAction, selectPageAction);
    btnSUSensor.style.background = "#3dffae";
    btnSDSensor.style.background = "#f8f8f8";
});

// SENSOR TABLE {
    // The datetime picker filter button
    btnDTSensor.addEventListener('click', (e) => {
        const timeStart = inputSDTSensor.value;
        const timeEnd = inputEDTSensor.value;
        if (inputSDTSensor.value != timeSensor.timeStart || inputEDTSensor.value != timeSensor.timeEnd) {
            if (inputSDTSensor.value <= inputEDTSensor.value) {
                timeSensor.timeStart = timeStart;
                timeSensor.timeEnd = timeEnd;
                callAPI(`http://localhost:3000/api/sensor/gettime/${timeStart}&${timeEnd}`, (data) => {
                    drawTable(rowSensorTable, columnSensorTable, data.getPage);
                    pageSelect(selectPageSensor, data.getInfo.numPage);
                });
            };
        }
    });

    // The sorting buttons
    btnSUSensor.addEventListener('click', (e) => {
        btnSUSensor.style.background = "#3dffae";
        btnSDSensor.style.background = "#f8f8f8";
        sortType = "ASC";
        sortDataSensor(selectSensor.value, sortType, 1);
    });
    btnSDSensor.addEventListener('click', (e) => {
        btnSUSensor.style.background = "#f8f8f8";
        btnSDSensor.style.background = "#3dffae";
        sortType = "DESC";
        sortDataSensor(selectSensor.value, sortType, 1);
    });

    // The search button
    btnSSensor.addEventListener('click', (e) => {
        if (selectSearch.value != preSelectSearchSensor) {
            preInputSensor = "";
            preSelectSearchSensor = selectSearch.value;
        }
        if (inputSSensor.value && inputSSensor.value != preInputSensor) {
            search = true;
            firstSearch = false;
            searchSensorData(1, "ASC");
            preInputSensor = inputSSensor.value;
        }
        else if (!firstSearch) {
            defaultPage("sensor", rowSensorTable, columnSensorTable, inputSDTSensor, inputEDTSensor, selectPageSensor);
            firstSearch = true;
        }
    });

    btnBackPageSensor.addEventListener('click', (e) => {
        btnGetPage(selectPageSensor, -1, btnBackPageSensor, btnNextPageSensor);
    });
    selectPageSensor.addEventListener('change', (e) => {
        btnGetPage(selectPageSensor, 0, btnBackPageSensor, btnNextPageSensor)
    });
    btnNextPageSensor.addEventListener('click', (e) => {
        btnGetPage(selectPageSensor, 1, btnBackPageSensor, btnNextPageSensor);
    });
// } SENSOR TABLE

// ACTION TABLE {
    btnDTAction.addEventListener('click', (e) => {
        btnBackPageAction.disabled = false;
        btnNextPageAction.disabled = false;
        if (inputSDTAction.value != timeActionCheck.timeStart || inputEDTAction.value != timeActionCheck.timeEnd) {
            if (inputSDTAction.value < inputEDTAction.value) {
                const data1 = inputSDTAction.value.replace(":", "%3A").replace("-", "%2D").replace("-", "%2D").replace(" ", "%20");
                const data2 = inputEDTAction.value.replace(":", "%3A").replace("-", "%2D").replace("-", "%2D").replace(" ", "%20");
                timeActionCheck.timeStart = inputSDTAction.value;
                timeActionCheck.timeEnd = inputEDTAction.value;
                callAPI(`http://localhost:3000/api/action/gettime/${data1}&${data2}`, (data) => {
                    //drawTable(data);
                });
                callAPI(`http://localhost:3000/api/action/gettimeinfo/${data1}&${data2}`, (data) => {
                    selectPageAction.textContent = 1;
                });
            };
        }
    });

    btnBackPageAction.addEventListener('click', (e) => {
        btnGetPage(selectPageAction, -1, btnBackPageAction, btnNextPageAction);
    });
    selectPageAction.addEventListener('change', (e) => {
        btnGetPage(selectPageAction, 0, btnBackPageAction, btnNextPageAction);
    });
    btnNextPageAction.addEventListener('click', (e) => {
        btnGetPage(selectPageAction, 1, btnBackPageAction, btnNextPageAction);
    });
// } ACTION TABLE
// } IMPLEMENT EVENT LISTENERS