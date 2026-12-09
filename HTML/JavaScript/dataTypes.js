/* 
 DataTypes in JS
        name, description, email , address, pincode, price, marks, isAdmin , pass  
        ''
        ""
        ` template lit + multi line string ` 
        1. string
        2. number 
        3. Boolean 
        4. undefined 
        5. null 
        6. object   array,object, function 
        7. bigInt 123456789023456789023456789n
        8. symbol    symbol("Rahul") not equal to symbol("Rahul") 
 */

        marks  = 23.90
        price = 67
        console.log(marks,price) // 23.90,67
        console.log(typeof price) //number
        isAdmin = true  // false
        console.log(typeof(isAdmin)) // boolean
        let age 
        console.log(typeof age)
        console.log(age) //error

        name1 = null
        console.log(typeof(name1)) // null

        emp = {
            name:"Rahul"
        }
        console.log(typeof emp)
        largeNum = 34567812345678123456789234567894567n
        console.log(typeof largeNum)
        RAHUL = Symbol("Rahul")
        console.log(typeof RAHUL)