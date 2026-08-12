let moviname="interstellar";
let tktprice=120;
let availableTickets =20;
let movierating =10;
console.log(moviname);
console.log(tktprice);
console.log(availableTickets);
console.log(movierating);
let movie={
    name:"interestellar",
price:120,
availableTickets:20,
rating:10
};
console.log(movie.name);
console.log(movie.price);
let age =18;
if(age<12)
{
    console.log("child");
}
else if( age<17)
{
    console.log("teen");
}
else if(age<60)
{
    console.log("adult");
}
else{
    console.log("senior")
}
let hall=1;
switch (hall)
{
case 1:
    console.log("hall A");
    break;
case 2:
    console.log("hall B");
    break;
 case 3:
     console.log("VIP hall");
    break;
 default :
     console.log("invalid hall");
}
let numberofticket=3;
let total=tktprice*numberofticket;
let discount=0;


if(numberofticket>=5)
{
    discount=total*1.0;

}
let finaltot=total-discpunt;
console.log("original total:",total);
console.log("Discount:",discount);
console.log("Final total:",finaltot);

function  calck(price,ticket) {
    let tootoalprice=price*ticket;
return tootoalprice;
}
let result=calck(120,3);
console.log(result);
for(let i=1;i<=10;i++)
{
    console.log("seat"+i);
}
let available=5;
while(available>0)
{
    --available;
    console.log("Remaining available tickets:", available);
}

let aTTemp =1;
do{
    console.log("Available tickets:",aTTemp);
    ++aTTemp;

}while(aTTemp<=3);
function showbookingsum(moviname,numberofticket,finaltotal)
{
    console.log("Movie:", moviname);
    console.log("Number of Tickets:", numberofticket);
    console.log("Final Total:", finaltotal);
if(numberofticket>0)
{
    showbookingsum(moviname,numberofticket,finaltot);
}
else{
    console.log("No tickets booked");
}
}
let movies=["interstellar","inception","tenet","dunkirk"];
for(let i=0;i<movies.length;i++)
{
    console.log("Movie:",movies[i]);
}
movies.push("the prestige");
console.log("After adding a movie:",movies);
movies.pop();
console.log("After removing a movie:",movies);
for(let i=0;i<movies.length;i++)
{
    console.log("Movie:",movies[i]);
}
////////////////////////MOT EMD////////////////////