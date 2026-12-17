import Foundation
import NaturalLanguage

struct Row: Decodable { let en, ar, correction, ref: String }
let data = try Data(contentsOf: URL(fileURLWithPath: "cases.json"))
let rows = try JSONDecoder().decode([Row].self, from: data)
func label(_ text: String) -> String {
    NLLanguageRecognizer.dominantLanguage(for: text)?.rawValue ?? "none"
}
let results = rows.map { r in
    [r.correction, r.correction + " 2026-77", r.correction + " " + r.ref, r.correction + " RESERVATION-77",
     r.en, r.ar, r.en + " " + r.ref, r.ar + " " + r.ref].map(label)
}
print(String(decoding: try JSONEncoder().encode(results), as: UTF8.self))
