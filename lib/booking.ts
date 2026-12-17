import { workshop } from './content'
import { subServices, topServices } from './services'

// Randevu formundaki "Konu" seçenekleri. Sayfadaki data-topic değerleri bunlardan biriyle eşleşirse form o konuyla açılır.
export const topicOptions = ['Henüz emin değilim', ...topServices.map((s) => s.name), ...subServices.map((s) => s.name), `Atölye: ${workshop.title}`]
