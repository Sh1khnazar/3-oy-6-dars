// 1-misol

// Array.prototype.findeven = function () {
// 	let newArray = []
// 	for (let i = 0; i < this.length; i++) {
// 		if (this[i] % 2 == 0) newArray[newArray.length] = this[i]
// 	}
// 	return newArray
// }
// let array = [1, 2, 3, 4, 5, 6, 7, 8]
// console.log(array.findeven())

// 2-misol

// String.prototype.extractNumbers = function () {
// 	return this.match(/\d+/g)?.map(Number) || []
// }
// let str = 'asdf123asdf5'
// console.log(str.extractNumbers())

// 3-misol

// function Person(name, bornYear, deadYear) {
// 	this.name = name
// 	this.bornYear = bornYear
// 	this.deadYear = deadYear
// }
// Person.prototype.getYoshi = function () {
// 	let umumiyYosh = this.deadYear - this.bornYear
// 	return `${this.name} ${umumiyYosh} yil umr ko'rgan`
// }
// let obj = new Person('Ali', 1945, 2024)
// console.log(obj.getYoshi())

// 4-misol

// function Person(name, age) {
// 	this.name = name
// 	this.age = age
// }
// Person.prototype.info = function () {
// 	console.log('Mening ismim ' + this.name + ', yoshim ' + this.age)
// }
// const person1 = new Person('Ali', 20)
// const person2 = new Person('Vali', 22)
// const person3 = new Person('Hasan', 25)

// person1.info()
// person2.info()
// person3.info()

// 5-misol

// Array.prototype.myConcat = function (arr) {
// 	let result = []
// 	for (let i = 0; i < this.length; i++) {
// 		result[result.length] = this[i]
// 	}
// 	for (let j = 0; j < arr.length; j++) {
// 		result[result.length] = arr[j]
// 	}
// 	return result
// }
// const a = [1, 2, 3]
// const b = [4, 5, 6]
// console.log(a.myConcat(b))

// 6-misol

// Object.prototype.Keys = function () {
// 	let keys = []
// 	for (let key in this) {
// 		if (this.hasOwnProperty(key)) {
// 			keys[keys.length] = key
// 		}
// 	}
// 	return keys
// }
// const obj = {
// 	name: 'Shixnazar',
// 	age: 20,
// 	job: 'Developer',
// }
// console.log(obj.Keys())

// 7-misol

// Object.prototype.convertToSom = function () {
// 	let kurs = 12000
// 	return (this.price * kurs).toLocaleString() + " so'm"
// }
// let mashina = {
// 	nomi: 'Malibu',
// 	price: 30000,
// }
// console.log(mashina.convertToSom())

// delete Object.prototype.convertToSom

// if (mashina.convertToSom === undefined) {
// 	console.log("Metod muvaffaqiyatli o'chirildi.")
// } else {
// 	console.log('Metod hali ham mavjud.')
// }

// 8-misol

// String.prototype.reverseText = function () {
// 	let result = ''
// 	for (let i = this.length - 1; i >= 0; i--) {
// 		result += this[i]
// 	}
// 	return result
// }

// const str = 'hello '
// console.log(str.reverseText())

// 9-misol

// Array.prototype.getOdd = function () {
// 	let result = []
// 	for (let i = 0; i < this.length; i++) {
// 		if (this[i] % 2 !== 0) {
// 			result[result.length] = this[i]
// 		}
// 	}
// 	return result
// }
// const array = [1, 2, 3, 4, 5, 6]
// console.log(array.getOdd())

// 10-misol

Object.prototype.countKeys = function () {
	let count = 0
	for (let key in this) {
		if (this.hasOwnProperty(key)) {
			count++
		}
	}
	return count
}
const obj = {
	name: 'Shixnazar',
	age: 20,
	job: 'Developer',
}
console.log(obj.countKeys())
