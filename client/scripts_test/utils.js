import elements from "./elements.js";

const {
    tabButtons,
    tabPanelId,
} = elements;

const utils = {
    callAPI: async (url, result) => {
        try {
            let getData = await fetch(url);
            result(await getData.json());
        }
        catch (error) {
            result(error);
        }
    },

    showPanel: (panelIndex) => {
        tabButtons.forEach(function (node) {
            node.style.paddingLeft = "";
            node.style.backgroundColor = "";
        });
        for (var idx = 0; idx < tabPanelId.length; idx++) {
            document.querySelector(tabPanelId[idx]).style.display = "none";
        };
        var tabPanel = document.querySelector(tabPanelId[panelIndex]);
        tabPanel.style.display = "block";
        tabButtons[panelIndex].style.paddingLeft = "40px";
        tabButtons[panelIndex].style.backgroundColor = "red";
    },

    datetimePicker: (element, defaultDateValue) => {
        flatpickr(element, {
            enableTime: true,
            dateFormat: "d-m-Y H:i",
            defaultDate: defaultDateValue,
            time_24hr: true
        });
    },

    formatTimeTable: (timeTable) => {
        // console.log('timeTable:', timeTable)
        const [date, time] = timeTable.split('T');
        const [year, month, day] = date.split('-');
        const [hour, minute, secondZ] = time.split(':');

        return day + "-" + month + "-" + year + " " + hour + ":" + minute;
    }
}

tabButtons.forEach((element, index) => {
    element.addEventListener("click", () => {
        utils.showPanel(index);
    });
});

export default utils;