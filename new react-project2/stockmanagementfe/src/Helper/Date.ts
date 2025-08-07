import dayjs from "dayjs";

export function DateSlashFormat(value:string|Date) {
    return dayjs(value).format('DD/MM/YYYY')
}