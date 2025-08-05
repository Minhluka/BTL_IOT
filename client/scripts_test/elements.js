const elements = {
    tabButtons: document.querySelectorAll(" .button"),
    tabPanelId: [".dashboard", ".introduce_tab", ".sensor_tab", ".action_tab"],
    colorTemp: ['#FFE6E6', '#FFCDCD', '#FFB3B3', '#FF9A9A', '#FF8080', '#FF6666', '#FF4D4D', '#FF3333', '#FF1A1A', '#FF0000'],
    colorHumi: ["#E3F2FD", "#BBDEFB", "#90CAF9", "#64B5F6", "#42A5F5", "#2196F3", "#1E88E5", "#1976D2", "#1565C0", "#0D47A1"],
    colorBright: ["#FFFDE7", "#FFF9C4", "#FFF59D", "#FFF176", "#FFEE58", "#FFEB3B", "#FDD835", "#FBC02D", "#F9A825", "#F57F17"],
    chart: new Chart('mychart', {
        type: 'line',
        data: {
            datasets: [{
                label: 'Nhiệt độ',
                data: [],
                yAxisID: 'y',
                cubicInterpolationMode: 'monotone',
                borderColor: "#FF0000",
                borderWidth: 0.4,
            },
            {
                label: 'Độ ẩm',
                cubicInterpolationMode: 'monotone',
                data: [],
                yAxisID: 'y',
                borderColor: "#0D47A1",
                borderWidth: 0.4,
            },
            {
                label: 'Ánh sáng',
                cubicInterpolationMode: 'monotone',
                data: [],
                yAxisID: 'y1',
                borderColor: "#F57F17",
                borderWidth: 0.4,
            },],
            labels: []
        },
        options: {
            responsive: true,
            scales: {
                x: {
                    display: true,
                },
                y: {
                    display: true,
                    position: 'left',
                    max: 100,
                    min: 0
                },
                y1: {
                    display: true,
                    position: 'right',
                    max: 1000,
                    min: 0
                }
            }
        }
    }),

    rowSensorTable: document.getElementById("sensor_table").getElementsByTagName('tbody')[0],
    columnSensorTable: document.getElementById("sensor_table").getElementsByTagName('thead')[0].getElementsByTagName('th'),
    rowActionTable: document.getElementById("action_table").getElementsByTagName('tbody')[0],
    columnActionTable: document.getElementById("action_table").getElementsByTagName('thead')[0].getElementsByTagName('th'),

    inputSDTSensor: document.getElementById('inputSDTSensor'),
    inputSDTAction: document.getElementById('inputSDTAction'),
    inputEDTSensor: document.getElementById('inputEDTSensor'),
    inputEDTAction: document.getElementById('inputEDTAction'),
    btnDTSensor: document.getElementById('btnDTSensor'),
    btnDTAction: document.getElementById('btnDTAction'),
    selectSensor: document.getElementById('selectSensor'),
    btnSUSensor: document.getElementById('btnSUSensor'),
    btnSDSensor: document.getElementById('btnSDSensor'),
    btnSSensor: document.getElementById('btnSSensor'),
    selectSearch: document.getElementById('selectSearch'),
    inputSSensor: document.getElementById('inputSSensor'),

    btnBackPageSensor: document.getElementById('btnBSensor'),
    btnBackPageAction: document.getElementById('btnBAction'),
    btnNextPageSensor: document.getElementById('btnNSensor'),
    btnNextPageAction: document.getElementById('btnNAction'),
    selectPageSensor: document.getElementById('pageSensor'),
    selectPageAction: document.getElementById('pageAction'),
};

export default elements;