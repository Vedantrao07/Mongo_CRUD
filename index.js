const mongoose=require("mongoose");

//1--how to connect with mongodb

main()
.then(()=>
    console.log("succesfull!!!"))
.catch(err=>console.log(err));

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/test"); 
}
//end 1

//2--how to make schema means colums in table(collections)

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    age:Number,
});

//end 2

//3--how to add this collections in db so use of model

const User=mongoose.model("User",userSchema);

//end 3

//4--add colums means documents in mongo

// const user3=new User({
//     name:"yugo",
//     email:"yug123#g.com",
//     age:52,
// });

// user3.save()
// .then((res)=>{
//     console.log(res);
// }).catch(err=>{
//     console.log(err);
// });

//end 4

//5--how to find rows in table

        //User.findById("6a2ba98c2be089920c4859e9").then((res)=>{
        //     console.log(res);
        // }).catch((err)=>{
        //     console.log(err);
        // });

 //end 5
 
 //6--how to update data

//  User.updateOne({name:"yugo"},{age:22})
//  .then(res=>{
//     console.log(res);
//  })
//  .catch(err=>{
//     console.log(err);
//  });

//  User.updateMany({name:"ved"},{age:85})
//  .then(res=>{
//     console.log(res);
//  })
//  .catch(err=>{
//     console.log(err);
//  });

// User.findOneAndUpdate({name:"ved"},{age:21},{new:true})
// .then(res=>{
//     console.log(res);
// })
// .catch(err=>{
//     console.log(err);
// });

//  User.findByIdAndUpdate("6a2bea70b1766b34eb9c22ea",{age:29})
//  .then(res=>{
//     console.log(res);
//  })
//  .catch(err=>{
//     console.log(err);
//  });

//end 6


//7--Delete

// User.findOneAndDelete({name:"ved"})
// .then(res=>{
//     console.log(res);
// })
// .catch(err=>{
//     console.log(err);
// });

// User.findByIdAndDelete('6a2baa1af418b7269ca025ea')
// .then(res=>{
//     console.log(res);
// })
// .catch(err=>{
//     console.log(err);
// });

//end 7