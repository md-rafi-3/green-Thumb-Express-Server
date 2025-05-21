const express = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
const cors = require('cors');
const app=express()
const port=process.env.PORT||3000;

// middleware
app.use(cors());
app.use(express.json());
// uri
const uri = "mongodb+srv://green-thumb-db:9yEeq5nggY5Yal79@cluster0.cmpq8iw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

   
    const featuredGardenersCollections=client.db("gardenDB").collection("feturedGardeners");


    app.get("/fetGardeners",async(req,res)=>{
       const result=await featuredGardenersCollections.find({status:"active"}).limit(6).toArray();
       res.send(result)

    })
    


    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/",async(req,res)=>{
    res.send("green thumb server is running")
});


app.listen(port,()=>{
    console.log("Green thumb server is running in port",port)
})