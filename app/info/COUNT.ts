let COUNT: number = 0;

export function IncrementCount(): number {
    COUNT += 1;
    return COUNT;
}

export function GetCount(): number {
    return COUNT;
}

export function ResetCount(): number {
    COUNT = 0
    return COUNT;
}