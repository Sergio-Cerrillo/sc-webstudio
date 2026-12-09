"use client"

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { createInitialData, type DemoData, type EnrollmentStatus, type Student } from "@/lib/demo-data"

interface DemoContextValue {
  data: DemoData
  ready: boolean
  update: (updater: (current: DemoData) => DemoData) => void
  reset: () => void
  addStudent: (student: Omit<Student, "id">) => void
  decideRequest: (id: string, status: EnrollmentStatus) => void
  addRequest: (name: string, sport: "Pádel" | "Tenis", groupId: string) => void
  markAttendance: (studentId: string, status: string) => void
  addNote: (studentId: string, text: string, shared: boolean) => void
}
const DemoContext = createContext<DemoContextValue | null>(null)
const STORAGE_KEY = "porciuncula-demo-v1"

export function DemoDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DemoData>(() => createInitialData())
  const [ready, setReady] = useState(false)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<DemoData>
        const initial = createInitialData()
        setData({ ...initial, ...parsed, attendanceRecords: parsed.attendanceRecords || [], notes: parsed.notes || initial.notes })
      }
    } catch { window.localStorage.removeItem(STORAGE_KEY) }
    setReady(true)
  }, [])
  useEffect(() => {
    if (ready) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }, [data, ready])
  const value = useMemo<DemoContextValue>(() => ({
    data, ready,
    update: (updater) => setData(updater),
    reset: () => setData(createInitialData()),
    addStudent: (student) => setData((current) => ({ ...current, students: [{ ...student, id: `student-${Date.now()}` }, ...current.students] })),
    decideRequest: (id, status) => setData((current) => {
      const request = current.requests.find((item) => item.id === id)
      if (!request || request.status !== "Pendiente") return current
      const group = current.groups.find((item) => item.id === request.groupId)
      if (status === "Aprobada" && group && group.students.length >= group.capacity) return current
      const updated = current.requests.map((item) => item.id === id ? { ...item, status } : item)
      if (status !== "Aprobada" || !group) return { ...current, requests: updated }
      const existingStudent = request.studentId ? current.students.find((student) => student.id === request.studentId) : undefined
      if (existingStudent) {
        const previousGroupId = existingStudent.groupId
        return {
          ...current,
          requests: updated,
          students: current.students.map((student) => student.id === existingStudent.id ? { ...student, groupId: group.id, coachId: group.coachId, sport: group.sport, level: group.level } : student),
          groups: current.groups.map((item) => item.id === group.id ? { ...item, students: item.students.includes(existingStudent.id) ? item.students : [...item.students, existingStudent.id] } : item.id === previousGroupId ? { ...item, students: item.students.filter((id) => id !== existingStudent.id) } : item),
        }
      }
      const studentId = `student-${Date.now()}`
      const student: Student = { id: studentId, name: request.name, sport: request.sport, age: 16, level: group.level, groupId: group.id, coachId: group.coachId, attendance: 100, payment: "Pendiente" }
      return { ...current, requests: updated, students: [student, ...current.students], groups: current.groups.map((item) => item.id === group.id ? { ...item, students: [...item.students, studentId] } : item) }
    }),
    addRequest: (name, sport, groupId) => setData((current) => {
      const group = current.groups.find((item) => item.id === groupId)
      if (!group || group.sport !== sport || current.requests.some((item) => item.name === name && item.groupId === groupId && item.status === "Pendiente")) return current
      return { ...current, requests: [{ id: `request-${Date.now()}`, name, sport, groupId, date: new Date().toISOString().slice(0, 10), status: "Pendiente" }, ...current.requests] }
    }),
    markAttendance: (studentId, status) => setData((current) => ({ ...current, students: current.students.map((student) => student.id === studentId ? { ...student, attendance: status === "Presente" ? Math.min(100, student.attendance + 1) : Math.max(0, student.attendance - 1) } : student) })),
    addNote: (studentId, text, shared) => setData((current) => ({ ...current, notes: [{ id: `note-${Date.now()}`, studentId, text, shared, date: new Date().toISOString().slice(0, 10) }, ...current.notes] })),
  }), [data, ready])
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>
}
export function useDemoData() {
  const context = useContext(DemoContext)
  if (!context) throw new Error("useDemoData debe usarse dentro de DemoDataProvider")
  return context
}
