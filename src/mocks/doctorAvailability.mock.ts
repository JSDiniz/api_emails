export type DoctorAvailability = {
  city: string;
  availability: {
    date: string; // YYYY-MM-DD
    periods: {
      start: string;
      end: string;
    }[];
  }[];
};

export const doctorAvailabilityMock: DoctorAvailability[] = [
  {
    city: "Manaus",
    availability: [

      // ===== DEZEMBRO 2026 =====
      { date: "2026-12-19", periods: [{ start: "13:00", end: "17:00" }] },
      { date: "2026-12-22", periods: [{ start: "08:00", end: "12:00" }] },
      { date: "2026-12-26", periods: [{ start: "13:00", end: "17:00" }] },
      { date: "2026-12-29", periods: [{ start: "08:00", end: "12:00" }] },

      // ===== JANEIRO 2027 =====
      { date: "2027-01-16", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-01-19", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-01-23", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-01-26", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-01-30", periods: [{ start: "13:30", end: "17:00" }] },

      // ===== FEVEREIRO 2027 =====
      { date: "2027-02-16", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-02-20", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-02-23", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-02-27", periods: [{ start: "13:30", end: "17:00" }] },

      // ===== MARÇO 2027 =====
      { date: "2027-03-20", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-03-23", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-03-27", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-03-30", periods: [{ start: "08:30", end: "12:00" }] },

      // ===== ABRIL 2027 =====
      { date: "2027-04-05", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-04-06", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-04-07", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-04-27", periods: [{ start: "08:30", end: "12:00" }] },

      // ===== MAIO 2027 =====
      { date: "2027-05-15", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-05-18", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-05-22", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-05-25", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-05-29", periods: [{ start: "13:30", end: "17:00" }] },

      // ===== JUNHO 2027 =====
      { date: "2027-06-19", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-06-22", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-06-26", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-06-29", periods: [{ start: "08:30", end: "12:00" }] },

      // ===== JULHO 2027 =====
      { date: "2027-07-17", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-07-20", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-07-24", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-07-27", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-07-31", periods: [{ start: "13:30", end: "17:00" }] },

      // ===== AGOSTO 2027 =====
      { date: "2027-08-14", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-08-21", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-08-24", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-08-28", periods: [{ start: "13:30", end: "17:00" }] },

      // ===== SETEMBRO 2027 =====
      { date: "2027-09-11", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-09-18", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-09-25", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-09-28", periods: [{ start: "08:30", end: "12:00" }] },

      // ===== OUTUBRO 2027 =====
      { date: "2027-10-16", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-10-19", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-10-23", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-10-26", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-10-30", periods: [{ start: "13:30", end: "17:00" }] },

      // ===== NOVEMBRO 2027 =====
      { date: "2027-11-13", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-11-20", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-11-27", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-11-30", periods: [{ start: "08:30", end: "12:00" }] },

      // ===== DEZEMBRO 2027 =====
      { date: "2027-12-04", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-12-18", periods: [{ start: "13:30", end: "17:00" }] },
      { date: "2027-12-21", periods: [{ start: "08:30", end: "12:00" }] },
      { date: "2027-12-28", periods: [{ start: "08:30", end: "12:00" }] },

    ],
  },
  // {
  //   city: "Itacoatiara",
  //   availability: [

  //     // ===== DEZEMBRO 2026 =====
  //     { date: "2026-12-01", periods: [{ start: "15:20", end: "18:20" }, { start: "19:00", end: "20:40" }] },
  //     { date: "2026-12-02", periods: [{ start: "09:00", end: "12:00" }, { start: "13:20", end: "18:20" }, { start: "19:00", end: "20:40" }] },
  //     { date: "2026-12-03", periods: [{ start: "09:00", end: "12:00" }, { start: "13:20", end: "18:20" }, { start: "19:00", end: "20:40" }] },
  //     { date: "2026-12-04", periods: [{ start: "09:00", end: "12:00" }, { start: "13:20", end: "18:20" }, { start: "19:00", end: "20:40" }] },
  //     { date: "2026-12-05", periods: [{ start: "09:00", end: "12:00" }, { start: "13:20", end: "18:20" }, { start: "19:00", end: "20:40" }] },

  //     // ===== JANEIRO 2026 =====
  //     { date: "2026-01-06", periods: [{ start: "15:00", end: "17:00" }, { start: "17:30", end: "20:30" }] },
  //     { date: "2026-01-07", periods: [{ start: "09:00", end: "12:00" }, { start: "14:00", end: "17:00" }, { start: "17:30", end: "20:30" }] },
  //     { date: "2026-01-08", periods: [{ start: "09:00", end: "12:00" }, { start: "14:00", end: "17:00" }, { start: "17:30", end: "20:30" }] },
  //     { date: "2026-01-09", periods: [{ start: "09:00", end: "12:00" }, { start: "14:00", end: "17:00" }, { start: "17:30", end: "20:30" }] },
  //     { date: "2026-01-10", periods: [{ start: "08:00", end: "12:00" }, { start: "13:00", end: "17:00" }] },

  //   ],
  // },
];
