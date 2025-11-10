// Simulation d'envoi : aucune configuration requise.
// Destinataires prévus : gaetan@nightvisionclub.com, contact@nightvisionclub.com, marco@nightvisionclub.com
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  try {
    const body = req.body || {};
    if (!body.fullName || !body.capacity || !body.phone) {
      return res.status(400).json({ error: 'Champs requis manquants.' });
    }
    // Ici, dans une version réelle, on enverrait l'email.
    // En mode SIMULATION, on renvoie juste ok:true.
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: 'Erreur serveur.' });
  }
}
