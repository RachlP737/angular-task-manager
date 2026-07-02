import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})

export class DataService {
private allData:string[]=["בננה","תפוז"]



gatAllData(){
    return this.allData
}




}