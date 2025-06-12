require('dotenv').config()
const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());


// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.q5p2qpd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
const uri = `mongodb://${process.env.DB_USER}:${process.env.DB_PASS}@ac-1v5kaxq-shard-00-00.q5p2qpd.mongodb.net:27017,ac-1v5kaxq-shard-00-01.q5p2qpd.mongodb.net:27017,ac-1v5kaxq-shard-00-02.q5p2qpd.mongodb.net:27017/?ssl=true&replicaSet=atlas-6gvq7c-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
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
    // await client.connect();
    const gardenersCollection1 = client.db("Assignment-10-update-serverside").collection("gardeners");
    const tipsCollections = client.db("Assignment-10-update-serverside").collection("tips-Collections");
    const likessCollections = client.db("Assignment-10-update-serverside").collection("tips-Collections");
    app.post('/gardeners', async (req, res) => {

      const docs = req.body;

      const result = await gardenersCollection1.insertMany(docs);
      res.send(result)
    })
    app.get('/gardeners', async (req, res) => {
      const result = await gardenersCollection1.find().limit(10).toArray();
      res.send(result)
    });
    //tips collections 
    // post tips
    app.post('/tips', async (req, res) => {

      const doc = req.body;
      const result = await tipsCollections.insertOne(doc);
      res.send(result);
    });
    //get tips
    app.get('/tips', async (req, res) => {
      const result = await tipsCollections.find().toArray();
      res.send(result)
    });
    app.get('/tips/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await tipsCollections.findOne(query);
      res.send(result);
    });
    app.get('/tips/email/:email', async (req, res) => {
      const email = req.params.email
      const query = { email: email }
      const result = await tipsCollections.find(query).toArray();
      res.send(result)
    });
    // get 6 tips
    app.get('/tips/trending/sixTips', async (req, res) => {
      const result = await tipsCollections.find().limit(6).toArray();
      res.send(result)
    });
    // get level wise
    app.get('/tips/selectlevel/:level', async (req, res) => {
      const level = req.params.level;
      const query = {
        level: level,
        condition: 'Public'
      };
      const result = await tipsCollections.find(query).toArray();
      res.send(result)
    })
    app.delete('/tips/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await tipsCollections.deleteOne(query);
      res.send(result)
    });
    //  tips put
    app.put('/tips/:id', async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const doc = req.body;
      const updatedDoc = {
        $set: doc
      };
      const options = { upsert: true };
      const result = await tipsCollections.updateOne(filter, updatedDoc, options);
      res.send(result)
    });
    //update like
    app.patch('/tips/like/:id', async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const updatedDoc = {
        $inc: { like: 1 }
      };
      const options = { upsert: true };


      const result = await likessCollections.updateOne(filter, updatedDoc, options);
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

app.get('/', (req, res) => {
  res.send('server is running');
});
app.listen(port, () => {
  console.log(`server is running on port ${port}`)
})