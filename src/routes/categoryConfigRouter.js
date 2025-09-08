const express = require('express');
const { getCategoryConfig, listCategoryConfigs, upsertCategoryConfig, deleteCategoryConfig } = require('../controllers/categoryConfigController');

const routerAPI = express.Router();

routerAPI.get('/', listCategoryConfigs);
routerAPI.get('/:key', getCategoryConfig);
routerAPI.post('/', upsertCategoryConfig);
routerAPI.delete('/:key', deleteCategoryConfig);

module.exports = routerAPI;

