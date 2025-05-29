require("dotenv").config();
const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use(express.json());

// uri
// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.cmpq8iw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
const uri = `mongodb://${process.env.DB_USER}:${process.env.DB_PASS}@ac-5bdykok-shard-00-00.cmpq8iw.mongodb.net:27017,ac-5bdykok-shard-00-01.cmpq8iw.mongodb.net:27017,ac-5bdykok-shard-00-02.cmpq8iw.mongodb.net:27017/?ssl=true&replicaSet=atlas-acsdx9-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();

    const gardenersCollections = client.db("gardenDB").collection("gardeners");
    const tipsCollections = client.db("gardenDB").collection("tips");

    app.post("/gardeners", async (req, res) => {
      const newGardeners = req.body;
      const result = await gardenersCollections.insertOne(newGardeners);
      res.send(result);
    });

    app.get("/gardeners", async (req, res) => {
      const email = req.query.email;
      const query = email ? { email: email } : {};
      const result = await gardenersCollections
        .find(query)
        .sort({ followers: -1 })
        .toArray();
      res.send(result);
    });

    app.get("/gardeners/featured", async (req, res) => {
      const result = await gardenersCollections
        .find({ status: "Active" })
        .sort({ followersCount: -1 })
        .limit(6)
        .toArray();
      res.send(result);
    });

    app.patch("/gardeners", async (req, res) => {
      const { email, displayName, photoURL, bio, expertise, location } =
        req.body;
      // console.log(email, displayName, photoURL, bio, expertise, location);
      const filter = { email: email };
      const updatedDoc = {
        $set: {
          displayName: displayName,
          photoURL: photoURL,
          bio: bio,
          location: location,
          expertise: expertise,
        },
      };

      const result = await gardenersCollections.updateOne(filter, updatedDoc);
      res.send(result);
    });

    // tips manage

    app.post("/tips", async (req, res) => {
      const newTips = req.body;
      const result = await tipsCollections.insertOne(newTips);
      res.send(result);
    });

    app.put("/tips/privet/:id", async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const options = { upsert: true };
      const tipsData = req.body;
      // console.log(tipsData);
      const updatedDoc = {
        $set: tipsData,
      };
      const result = await tipsCollections.updateOne(
        filter,
        updatedDoc,
        options
      );
      res.send(result);
    });

    app.patch("/tips/privet", async (req, res) => {
      const { _id, likeCount } = req.body;
      const filter = { _id: new ObjectId(_id) };
      const updatedDoc = {
        $set: {
          likeCount: likeCount,
        },
      };
      const result = await tipsCollections.updateOne(filter, updatedDoc);
      res.send(result);
    });

    app.get("/tips/privet", async (req, res) => {
      const result = await tipsCollections.find().toArray();
      res.send(result);
    });

    app.delete("/tips/privet/:id", async (req, res) => {
      const id = req.params.id;
      const quary = { _id: new ObjectId(id) };
      const result = await tipsCollections.deleteOne(quary);
      res.send(result);
    });

    app.get("/tips/privet/:id", async (req, res) => {
      const id = req.params.id;
      const quary = { _id: new ObjectId(id) };
      const result = await tipsCollections.findOne(quary);
      res.send(result);
    });

    app.get("/tips", async (req, res) => {
      const result = await tipsCollections
        .find({ availability: "public" })
        .toArray();
      res.send(result);
    });
    app.get("/tips/tranding", async (req, res) => {
      const result = await tipsCollections
        .find()
        .sort({ likesCount: -1 })
        .limit(6)
        .toArray();
      res.send(result);
    });

    app.get("/tips/:id", async (req, res) => {
      const id = req.params.id;
      const quary = { _id: new ObjectId(id) };
      const result = await tipsCollections.findOne(quary);
      res.send(result);
    });

    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", async (req, res) => {
  res.send("green thumb server is running");
});

app.listen(port, () => {
  console.log("Green thumb server is running in port", port);
});
