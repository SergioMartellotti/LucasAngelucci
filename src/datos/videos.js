// Videos de su canal (@lsangelucci) y del dúo, revisados en diciembre de 2026.
// autor: quién compuso la obra, si el título de YouTube lo dice. Lo que no figura, se deja vacío.

export const categorias = [
  { id: 'todos', nombre: 'Todos' },
  { id: 'atipico', nombre: 'Atípico Dúo' },
  { id: 'propio', nombre: 'Obra propia' },
  { id: 'tango', nombre: 'Tango al piano' },
  { id: 'folklore', nombre: 'Folklore' },
  { id: 'camara', nombre: 'Académico' },
  { id: 'otros', nombre: 'Rock y otras músicas' },
];

export const videos = [
  { id: 'RYgQ4o_DQvo', titulo: 'Flor de Fernet', autor: 'Virgilio Expósito, letra de Paula Di Pardo', grupo: 'Atípico Dúo', categoria: 'atipico', anio: 2026, destacado: true },
  { id: 'sN4uEOwBjHc', titulo: 'Tardes de «Tango y tarot»', grupo: 'Atípico Dúo', categoria: 'atipico', anio: 2026 },
  { id: 'n_4foIcFlBY', titulo: 'Adiós Nonino', autor: 'Astor Piazzolla', grupo: 'Atípico Dúo', categoria: 'atipico', lugar: 'en vivo en Zsír' },
  { id: 'qE3FxDB0Q74', titulo: 'Ayer bajé al poblao', grupo: 'Atípico Dúo', categoria: 'atipico' },
  { id: 'JXgErffK2Qo', titulo: 'En vivo en Makarska, Croacia', grupo: 'Atípico Dúo', categoria: 'atipico', anio: 2025 },
  { id: 'QNZVDI_PKfE', titulo: 'Selección de tangos', grupo: 'Atípico Dúo', categoria: 'atipico' },
  { id: '6b2n6goB4y8', titulo: 'Oblivion', autor: 'Astor Piazzolla', grupo: 'Atípico Dúo', categoria: 'atipico' },
  { id: 'nOZoch8d9ro', titulo: 'Fetiche', grupo: 'Atípico Dúo', categoria: 'atipico' },
  { id: '1ATRFpMrgr8', titulo: 'Danzarín', autor: 'Julián Plaza', grupo: 'Atípico Dúo', categoria: 'atipico' },
  { id: 'gOvpne_JATg', titulo: 'Gallo ciego', autor: 'Agustín Bardi', grupo: 'Atípico Dúo', categoria: 'atipico' },

  { id: 'PpbIRkD-WUg', titulo: 'Un día en la vida', autor: 'Lucas Angelucci', categoria: 'propio', anio: 2026, destacado: true },
  { id: 'uEWkthklSMs', titulo: 'Flores en el hormigón', autor: 'composición colectiva', categoria: 'propio' },
  { id: 'BeXg1qOVIno', titulo: 'Juan', autor: 'composición colectiva', grupo: 'Melusa', categoria: 'propio' },
  { id: 'dl27xECyQ1U', titulo: 'Zamba de la sirena', autor: 'Gustavo «Cuchi» Leguizamón, arreglo propio para cuarteto', categoria: 'propio' },
  { id: 'DyZWNXFk73E', titulo: 'Desafinado', autor: 'Jobim y Mendonça, arreglo de Aixa y Lucas', categoria: 'propio' },

  { id: 'GMjjtnTJ1d4', titulo: 'Invierno porteño', autor: 'Astor Piazzolla', categoria: 'tango' },
  { id: '0vEIxJR7tE4', titulo: 'Verano porteño', autor: 'Astor Piazzolla', categoria: 'tango' },
  { id: 'L6VQaizOM9k', titulo: 'Aquellos tangos camperos', autor: 'Horacio Salgán', categoria: 'tango' },
  { id: 'ln95knqobP8', titulo: 'A fuego lento (fragmentos)', autor: 'Horacio Salgán', categoria: 'tango' },

  { id: 'bgVByOS5sJY', titulo: 'La trunca norte', autor: 'O. Alem y R. Mercado, arreglo de L. Saba', categoria: 'folklore' },
  { id: 'jlGS8vPhwgY', titulo: 'Zamba del silbador', autor: 'Gustavo «Cuchi» Leguizamón', categoria: 'folklore' },
  { id: 'VHypU1ScSDg', titulo: 'De solo estar', autor: 'Gustavo «Cuchi» Leguizamón', categoria: 'folklore' },
  { id: 'I3lcwbrFQ4A', titulo: 'La Caú', autor: 'chamamé, arreglo de Rudi y Niní Flores', categoria: 'folklore' },
  { id: '2o4Cna3YEh0', titulo: 'Milonga gris', autor: 'Carlos Aguirre', categoria: 'folklore' },

  { id: 'wDFF1F1gIYg', titulo: 'Danzas concertantes', autor: 'Leo Brouwer', categoria: 'camara' },
  { id: 'qh1ukZJY7-4', titulo: 'Piezas románticas', autor: 'Antonín Dvořák', categoria: 'camara' },
  { id: '7ggZu1WmDus', titulo: 'Gymnopédies 1, 2 y 3', autor: 'Erik Satie', categoria: 'camara' },

  { id: 'FNM6LTzwNPs', titulo: 'Como lo ensayamos', grupo: 'Yaguii & Luquii', categoria: 'otros' },
  { id: 'JHtgTi9IjvE', titulo: 'Quedándote o yéndote', autor: 'Luis Alberto Spinetta', categoria: 'otros' },
  { id: 'rSC2u1uk7zs', titulo: 'A Starosta, el idiota', autor: 'Pescado Rabioso', categoria: 'otros' },
  { id: 'eqXeZ3jEb6I', titulo: 'Viernes 3 AM', autor: 'Serú Girán', categoria: 'otros' },
  { id: 'kif67_4-Kj4', titulo: 'Zapada n.º 6, con sintetizadores', categoria: 'otros' },
];

export const miniatura = (id, calidad = 'hqdefault') => `https://i.ytimg.com/vi/${id}/${calidad}.jpg`;
export const enYouTube = (id) => `https://www.youtube.com/watch?v=${id}`;
export const videoPorId = (id) => videos.find((v) => v.id === id);
