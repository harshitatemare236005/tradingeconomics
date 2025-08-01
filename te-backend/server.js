// server.js
const express = require('express');
const cors = require('cors');
const te = require('tradingeconomics');

const app = express();
const PORT = 5000;

app.use(cors());

// Login to TradingEconomics
te.login('c5b5523464e84da:qcc7efnq8uud70j');

// Route to get and store data
/*app.get('/api/indicators', (req, res) => { te.getIndicatorData(country = ['mexico', 'sweden']).then(function(data){
    console.log('✅ Data fetched successfully');
    res.json(data);             
    });
});*/
app.get('/api/indicators', (req, res) => {
  te.getIndicatorData( country= ['mexico','sweden', 'new zealand', 'thailand'] )
    .then(data => {
      console.log('Data fetched successfully');
      res.json(data);
    })
    .catch(err => {
      console.error('❌ Error fetching data:', err);
      res.status(500).send('Error fetching data');
    });
});

app.listen(PORT, () => {
  console.log();
});
