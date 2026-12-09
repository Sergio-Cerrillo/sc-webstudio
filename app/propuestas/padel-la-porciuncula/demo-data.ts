export type Sport = "Pádel" | "Tenis"
export type EnrollmentStatus = "Pendiente" | "Aprobada" | "Rechazada" | "Lista de espera"
export type AttendanceStatus = "Presente" | "Ausente" | "Ausencia justificada"

export interface Coach { id: string; name: string; sport: Sport; specialty: string; email: string; phone?: string; experience?: string; availability?: string }
export interface Student { id: string; name: string; sport: Sport; age: number; level: string; groupId: string; coachId: string; attendance: number; payment: "Al día" | "Pendiente" }
export interface TrainingGroup { id: string; name: string; sport: Sport; level: string; coachId: string; students: string[]; capacity: number; schedule: string; court: string; price: number }
export interface EnrollmentRequest { id: string; name: string; sport: Sport; groupId: string; date: string; status: EnrollmentStatus; studentId?: string }
export interface Tournament { id: string; slug: string; name: string; sport: Sport; date: string; deadline: string; price: number; capacity: number; registered: number; status: string; format: string }
export interface Payment { id: string; name: string; concept: string; amount: number; date: string; status: "Pagado" | "Pendiente"; type: "Academia" | "Torneo" }
export interface Lesson { id: string; groupId: string; date: string; time: string; duration: number; court: string; status: "Programada" | "Cancelada" }
export interface AttendanceRecord { id: string; lessonId: string; studentId: string; status: "Presente" | "Ausente" | "Ausencia justificada"; observation?: string }
export interface DemoData { coaches: Coach[]; students: Student[]; groups: TrainingGroup[]; requests: EnrollmentRequest[]; tournaments: Tournament[]; payments: Payment[]; lessons: Lesson[]; attendanceRecords?: AttendanceRecord[]; notes: { id: string; studentId: string; text: string; shared: boolean; date: string; category?: string }[]; headline: string }

const firstNames = ["Lucía", "Martín", "Sofía", "Hugo", "Valeria", "Leo", "Carla", "Pablo", "Claudia", "Mateo", "Alba", "Daniel", "Irene", "Lucas", "Nora", "Gabriel", "Elena", "Adrián", "Marina", "Diego"]
const lastNames = ["García", "Ferrer", "Martí", "Soler", "Ribas", "Navarro", "Vidal", "Serra", "Pons", "Torres", "Molina", "Cano", "Riera", "López", "Costa", "Moreno"]
const coachNames = ["Marc Ferrer", "Júlia Riera", "Pau Serra", "Núria Vidal", "Andreu Costa", "Marta Pons", "Joan Ribas", "Clara Soler"]

export function createInitialData(): DemoData {
  const coaches: Coach[] = coachNames.map((name, index) => ({ id: `coach-${index + 1}`, name, sport: index % 3 === 0 ? "Tenis" : "Pádel", specialty: ["Técnica y táctica", "Formación junior", "Competición", "Iniciación"][index % 4], email: `${name.toLowerCase().replace(" ", ".")}@demo.club` }))
  const groups: TrainingGroup[] = Array.from({ length: 18 }, (_, index) => {
    const sport: Sport = index % 4 === 0 ? "Tenis" : "Pádel"
    return { id: `group-${index + 1}`, name: `${sport === "Pádel" ? "Pádel" : "Tenis"} ${["Iniciación", "Intermedio", "Avanzado", "Competición"][index % 4]} · ${index + 1}`, sport, level: ["Iniciación", "Intermedio", "Avanzado", "Competición"][index % 4], coachId: `coach-${(index % 8) + 1}`, students: [], capacity: 10 + index % 5, schedule: ["Lun · 18:00", "Mar · 19:30", "Mié · 17:00", "Jue · 20:00", "Sáb · 10:00"][index % 5], court: sport === "Pádel" ? `Pista ${((index % 10) + 1).toString().padStart(2, "0")}` : `Tenis ${index % 2 + 1}`, price: 58 + (index % 4) * 8 }
  })
  const students: Student[] = Array.from({ length: 148 }, (_, index) => {
    const group = groups[index % groups.length]
    const student = { id: `student-${index + 1}`, name: `${firstNames[index % firstNames.length]} ${lastNames[Math.floor(index / firstNames.length) % lastNames.length]}`, sport: group.sport, age: 9 + (index * 7) % 52, level: group.level, groupId: group.id, coachId: group.coachId, attendance: 68 + (index * 13) % 33, payment: index % 7 === 0 ? "Pendiente" as const : "Al día" as const }
    group.students.push(student.id)
    return student
  })
  const today = new Date()
  const dateOffset = (days: number) => { const d = new Date(today); d.setDate(d.getDate() + days); return d.toISOString().slice(0, 10) }
  const tournaments: Tournament[] = [
    { id: "t-1", slug: "open-mallorca-padel", name: "Open Mallorca · Pádel", sport: "Pádel", date: dateOffset(12), deadline: dateOffset(8), price: 24, capacity: 48, registered: 32, status: "Inscripciones abiertas", format: "Dobles · Cuadro eliminatorio" },
    { id: "t-2", slug: "lliga-nocturna", name: "Lliga Nocturna Porciúncula", sport: "Pádel", date: dateOffset(26), deadline: dateOffset(21), price: 18, capacity: 32, registered: 21, status: "Inscripciones abiertas", format: "Dobles · Liga por grupos" },
    { id: "t-3", slug: "tennis-sessions", name: "Tennis Sessions · Primavera", sport: "Tenis", date: dateOffset(40), deadline: dateOffset(34), price: 20, capacity: 24, registered: 13, status: "Publicado", format: "Individual · Round robin" },
    ...Array.from({ length: 5 }, (_, i) => ({ id: `past-${i}`, slug: `torneo-historico-${i}`, name: ["Copa de Mallorca", "Open de Invierno", "Torneo de Primavera", "Challenge Porciúncula", "Cierre de Temporada"][i], sport: i % 2 ? "Tenis" as const : "Pádel" as const, date: dateOffset(-30 - i * 18), deadline: dateOffset(-40 - i * 18), price: 20 + i, capacity: 32, registered: 30, status: "Finalizado", format: "Dobles · Competición" }))
  ]
  const lessons: Lesson[] = Array.from({ length: 42 }, (_, index) => ({ id: `lesson-${index + 1}`, groupId: groups[index % groups.length].id, date: dateOffset(index % 7), time: ["09:00", "10:30", "16:00", "17:30", "19:00", "20:30"][index % 6], duration: 60 + (index % 2) * 30, court: groups[index % groups.length].court, status: "Programada" as const }))
  const requests: EnrollmentRequest[] = Array.from({ length: 12 }, (_, index) => ({ id: `request-${index + 1}`, name: `${firstNames[(index + 4) % firstNames.length]} ${lastNames[(index + 3) % lastNames.length]}`, sport: groups[index % groups.length].sport, groupId: groups[index % groups.length].id, date: dateOffset(-index), status: "Pendiente" as const }))
  const payments: Payment[] = Array.from({ length: 32 }, (_, index) => ({ id: `payment-${index + 1}`, name: students[index].name, concept: index % 6 === 0 ? "Inscripción torneo" : "Cuota academia · junio", amount: index % 6 === 0 ? 24 : groups[index % groups.length].price, date: dateOffset(-index % 28), status: index % 5 === 0 ? "Pendiente" as const : "Pagado" as const, type: index % 6 === 0 ? "Torneo" as const : "Academia" as const }))
  return { coaches, students, groups, requests, tournaments, payments, lessons, notes: [{ id: "note-1", studentId: students[0].id, text: "Gran mejora en el control de la volea durante los últimos entrenamientos.", shared: true, date: dateOffset(-2) }], headline: "EL JUEGO EMPIEZA AQUÍ." }
}
