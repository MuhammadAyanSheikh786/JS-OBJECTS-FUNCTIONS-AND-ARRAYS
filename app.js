let car = {

make: "Toyota" ,
model: "Corolla" ,
year: 2021 ,
Color: [ "black","grey", "white" ] ,
hybrid: true ,


 drive: function  () {
    console.log ("car is driving" )
} ,

 stop: function  () {
    console.log ("car is not driving" )
}

};

console.log (
    "Make:" , car.make
)
console.log (
    "color:" , car.Color[0]
)

car.drive ()
car.stop ()