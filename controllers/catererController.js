const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dataPath = path.join(__dirname, '../data/caterers.json');

const getCaterersData = () => {
  const jsonData = fs.readFileSync(dataPath);
  return JSON.parse(jsonData);
};

const saveCaterersData = (data) => {
  const stringifyData = JSON.stringify(data, null, 2);
  fs.writeFileSync(dataPath, stringifyData);
};

// GET /api/caterers
const getCaterers = (req, res) => {
  try {
    let caterers = getCaterersData();
    const { name, maxPrice } = req.query;

    if (name) {
      caterers = caterers.filter(c => c.name.toLowerCase().includes(name.toLowerCase()));
    }

    if (maxPrice) {
      caterers = caterers.filter(c => c.pricePerPlate <= parseInt(maxPrice));
    }

    res.status(200).json(caterers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching caterers', error: error.message });
  }
};

// GET /api/caterers/:id
const getCatererById = (req, res) => {
  try {
    const caterers = getCaterersData();
    const caterer = caterers.find(c => c.id === req.params.id);

    if (!caterer) {
      return res.status(404).json({ message: 'Caterer not found' });
    }

    res.status(200).json(caterer);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching caterer', error: error.message });
  }
};


const createCaterer = (req, res) => {
  try {
    const caterers = getCaterersData();
    const newCaterer = {
      id: Date.now().toString(), 
      ...req.body
    };

    caterers.push(newCaterer);
    saveCaterersData(caterers);

    res.status(201).json(newCaterer);
  } catch (error) {
    res.status(500).json({ message: 'Error creating caterer', error: error.message });
  }
};

module.exports = {
  getCaterers,
  getCatererById,
  createCaterer
};
