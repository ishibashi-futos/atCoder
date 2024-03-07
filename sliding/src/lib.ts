export default function sliding<T, V>(arr: T[], size: number, f: (buffer: T[]) => V): void {
    const buffer = new Array<T>();

    for (const item of arr) {
        buffer.push(item);
        if (buffer.length > size) {
            buffer.shift();
        }
        f(buffer);
    }
}