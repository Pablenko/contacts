export class UploadFileResponse {
  reason: string;
  newCount: number;
  updatedCount: number;

  constructor(reason: string, newCount: number, updatedCount: number) {
    this.reason = reason;
    this.newCount = newCount;
    this.updatedCount = updatedCount;
  }
}

export class Contact {
    name: string
    email: string
    
    constructor(name: string, email: string) {
        this.name = name
        this.email = email
    }
}