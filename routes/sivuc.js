const express = require('express');
const router = express.Router();
const { 
    getClients, 
    getMetrics, 
    saveDraft, 
    deleteDraft,
    publishReport 
} = require('../controllers/sivuc');

// Catálogo de empresas y programas soportados
router.get('/clients', getClients);

// Métricas propuestas (Ride SQL + históricos + cálculo de impacto)
router.get('/metrics', getMetrics);

// Guardado, recuperación y eliminación de borradores para Vanessa
router.post('/draft', saveDraft);
router.delete('/draft', deleteDraft);

// Publicación de informe final
router.post('/publish', publishReport);

module.exports = router;
