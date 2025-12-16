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


let PHONE: string = "+2519............."
let EMAIL: string = "cyber@ette.com.et"


export function SetPhonoe(phone: string) {
    PHONE = phone
}

export function SetEmail(phone: string) {
    EMAIL = phone
}


export function GetPhonoe(): string {
    return PHONE
}

export function GetEmail(): string {
    return EMAIL
}
