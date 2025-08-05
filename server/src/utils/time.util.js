function timeFormatter(datetime) {
    // console.log('datetime:', datetime)
    const [date, time] = datetime.split(' ');
    const [day, month, year] = date.split('-');
    return year + "-" + month + "-" + day + " " + time + ':00';
}

module.exports = timeFormatter;