function totalFine( fare ) {
        
        if (fare > 0  ){
            fare = fare + fare*20/100 + 30 ;
        }
        else {
            fare = 'Invalid'
        }
        return fare;
}
// console.log(totalFine("Gorib tai ticket katinai"));
