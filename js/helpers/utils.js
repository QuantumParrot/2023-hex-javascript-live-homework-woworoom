const formatDate = unit => `${unit > 9 ? '' : '0'}${unit}`;

export function toDate(ms) {

    const timestamp = new Date(ms);

    const month = formatDate(timestamp.getMonth() + 1);
    const day = formatDate(timestamp.getDate());

    const h = formatDate(timestamp.getHours());
    const m = formatDate(timestamp.getMinutes());
    const s = formatDate(timestamp.getSeconds());

    const date = `${timestamp.getFullYear()}/${month}/${day}`
    const time = `${h}:${m}:${s}`

    return `${date} ${time}`

}

export function toThousands(num) {

    let parts = num.toString().split('.');

    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    return parts.join('.');

}