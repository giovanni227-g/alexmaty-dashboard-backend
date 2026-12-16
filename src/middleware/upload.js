import multer from 'multer'
import path from 'path'

// Salva i file caricati nella cartella uploads/ con un nome unico
const storage = multer.diskStorage({
  // cartella uploads/ nella root del progetto (non dentro src)
  destination: (req, file, cb) => cb(null, 'uploads/'), //cb callback, null = nessun errore, salva in uploads/
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9) // genera un nome unico per il file
    cb(null, unique + path.extname(file.originalname)) // salva il file con estensione originale
  }
})

// export default: nelle rotte scriverai upload.single('image')
export default multer({ storage })
