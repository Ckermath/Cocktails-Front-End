import jsonData from '../assets/cocktails.json';

export class DataService {

    pageSize: number = 3;

    getCocktails(page: number){
        let pageStart = (page - 1) * this.pageSize;
        let pageEnd = pageStart + this.pageSize;
        return jsonData.slice(pageStart, pageEnd);
    }
    getLastPageNumber() {
        return Math.ceil( jsonData.length / this.pageSize );
        }
    
    getCocktail(id: any) {
        let dataToReturn: any[] = [];
        jsonData.forEach( function(cocktail) {
            if (cocktail['_id']['$oid'] == id) {
                dataToReturn.push( cocktail );
            }
        })
        return dataToReturn;
    }
}