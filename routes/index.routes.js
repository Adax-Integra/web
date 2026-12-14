import { Router } from 'express';

const router = Router(); 

router.get('/', (req, res) => {
  res.render('index', { title: 'Adax Digitales' });
});

router.get('/aviso-de-privacidad/adax-integra', (req, res) => {
  res.render('aviso-de-privacidad-integra', { title: 'Aviso de Privacidad | Adax Integra' });
});

router.get('/adax-integra', (req, res) => {
  res.render('integra', { title: 'Adax Integra' });
});

router.get('/adax-integra/delete-data', (req, res) => {
  res.render('delete-data', { title: 'Eliminación de datos | Adax Integra' });
});

router.get('/aviso-de-privacidad', (req, res) => {
  res.render('aviso-de-privacidad', { title: 'Aviso de Privacidad' });
});

router.get('/aviso-de-privacidad/asociacion', (req, res) => {
  res.render('aviso-de-privacidad-asociacion', { title: 'Aviso de Privacidad | Adax Digitales' });
});

export default router;