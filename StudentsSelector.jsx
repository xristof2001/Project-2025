import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Users, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function StudentSelector({ students, selectedStudents, onStudentToggle, maxStudents = 3 }) {
  return (
    <Card className="border-slate-200 bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-slate-900">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-600" />
            Select Students
          </div>
          <Badge variant="outline" className="bg-white/70">
            {selectedStudents.length}/{maxStudents} selected
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {students.map((student) => (
            <div key={student.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
              <Checkbox
                checked={selectedStudents.some(s => s.id === student.id)}
                onCheckedChange={() => onStudentToggle(student)}
                disabled={!selectedStudents.some(s => s.id === student.id) && selectedStudents.length >= maxStudents}
                className="mt-1 border-slate-300 data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center">
                    <span className="text-white font-medium text-sm">
                      {student.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{student.name}</p>
                    {student.grade_level && (
                      <div className="flex items-center gap-1 mt-1">
                        <GraduationCap className="w-3 h-3 text-slate-500" />
                        <span className="text-sm text-slate-500">{student.grade_level}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedStudents.length === maxStudents && (
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-sm text-amber-800">
              Maximum group size reached. Unselect a student to add another.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}