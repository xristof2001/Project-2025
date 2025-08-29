import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function TutorSelector({ tutors, selectedTutor, onTutorSelect }) {
  const handleTutorChange = (tutorId) => {
    const tutor = tutors.find(t => t.id === tutorId);
    onTutorSelect(tutor);
  };

  return (
    <Card className="border-slate-200 bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-slate-900">
          <User className="w-5 h-5 text-blue-600" />
          Select Tutor
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Select value={selectedTutor?.id || ""} onValueChange={handleTutorChange}>
          <SelectTrigger className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20">
            <SelectValue placeholder="Choose a tutor" />
          </SelectTrigger>
          <SelectContent>
            {tutors.map((tutor) => (
              <SelectItem key={tutor.id} value={tutor.id}>
                <div className="flex items-center gap-3 py-1">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center">
                    <span className="text-white font-medium text-sm">
                      {tutor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium">{tutor.name}</p>
                    <p className="text-sm text-slate-500">{tutor.subject}</p>
                  </div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {selectedTutor && (
          <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-emerald-50 rounded-xl border border-blue-100">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold">
                  {selectedTutor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">{selectedTutor.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <BookOpen className="w-4 h-4 text-slate-500" />
                  <span className="text-slate-600">{selectedTutor.subject}</span>
                </div>
                {selectedTutor.specialties && selectedTutor.specialties.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {selectedTutor.specialties.slice(0, 3).map((specialty, index) => (
                      <Badge key={index} variant="secondary" className="text-xs bg-white/70">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}