/* University Tour - Orientation Programme 2026
   This file holds everything you are likely to edit: the settings and the list of stops.
   The easiest way to fill in lat/lng is the built-in setup mode (open index.html#setup),
   which writes a new copy of this file for you. */

window.TOUR_CONFIG = {
  "title": "University Tour",
  "subtitle": "Orientation Programme 2026",
  "center": [6.7951, 79.9009],
  "zoom": 17,
  "radius": 30,
  "lockPhotos": false
};

/* center      where the map opens until stops have been pinned (lat, lng)
   radius      how close (metres) a student must be for a stop's photo to appear;
               give a single stop its own value with "radius": 15
   lockPhotos  true = a stop's photo stays hidden until the student has reached it */

window.TOUR_PLACES = [
  { "id": "faculty-of-business", "name": "Faculty of Business", "group": "Faculty of Business", "lat": null, "lng": null, "photo": "photos/faculty-of-business.jpg", "note": "" },
  { "id": "dept-ds", "name": "Dept of DS", "group": "Faculty of Business", "lat": null, "lng": null, "photo": "photos/dept-ds.jpg", "note": "" },
  { "id": "dept-im", "name": "Dept of IM", "group": "Faculty of Business", "lat": null, "lng": null, "photo": "photos/dept-im.jpg", "note": "" },
  { "id": "dept-mot", "name": "Dept of MoT", "group": "Faculty of Business", "lat": null, "lng": null, "photo": "photos/dept-mot.jpg", "note": "" },
  { "id": "fob-deans-office", "name": "FoB Dean's Office", "group": "Faculty of Business", "lat": null, "lng": null, "photo": "photos/fob-deans-office.jpg", "note": "" },
  { "id": "fob-ugs-division", "name": "FoB UGS Division", "group": "Faculty of Business", "lat": null, "lng": null, "photo": "photos/fob-ugs-division.jpg", "note": "" },
  { "id": "fob-l-block", "name": "FoB Lecture Halls and Labs - L-Block", "group": "Faculty of Business", "lat": null, "lng": null, "photo": "photos/fob-l-block.jpg", "note": "" },
  { "id": "fob-steel-building", "name": "FoB Lecture Halls and Labs - Steel Building", "group": "Faculty of Business", "lat": null, "lng": null, "photo": "photos/fob-steel-building.jpg", "note": "" },
  { "id": "fob-pink-building", "name": "FoB Lecture Halls and Labs - Pink Building", "group": "Faculty of Business", "lat": null, "lng": null, "photo": "photos/fob-pink-building.jpg", "note": "" },

  { "id": "dvc-office", "name": "DVC Office", "group": "Administration and Services", "lat": null, "lng": null, "photo": "photos/dvc-office.jpg", "note": "" },
  { "id": "library", "name": "Library", "group": "Administration and Services", "lat": null, "lng": null, "photo": "photos/library.jpg", "note": "" },
  { "id": "examinations-division", "name": "Examinations Division", "group": "Administration and Services", "lat": null, "lng": null, "photo": "photos/examinations-division.jpg", "note": "" },
  { "id": "welfare-division", "name": "Welfare Division", "group": "Administration and Services", "lat": null, "lng": null, "photo": "photos/welfare-division.jpg", "note": "" },
  { "id": "boc-campus-branch", "name": "BoC Campus Branch", "group": "Administration and Services", "lat": null, "lng": null, "photo": "photos/boc-campus-branch.jpg", "note": "" },
  { "id": "medical-centre", "name": "Medical Centre", "group": "Administration and Services", "lat": null, "lng": null, "photo": "photos/medical-centre.jpg", "note": "" },
  { "id": "security-office", "name": "Security Office", "group": "Administration and Services", "lat": null, "lng": null, "photo": "photos/security-office.jpg", "note": "" },
  { "id": "finance-division", "name": "Finance Division", "group": "Administration and Services", "lat": null, "lng": null, "photo": "photos/finance-division.jpg", "note": "" },
  { "id": "institutional-affairs-division", "name": "Institutional Affairs Division", "group": "Administration and Services", "lat": null, "lng": null, "photo": "photos/institutional-affairs-division.jpg", "note": "" },

  { "id": "exam-hall-01", "name": "Exam Hall 01", "group": "Exam Halls", "lat": null, "lng": null, "photo": "photos/exam-hall-01.jpg", "note": "" },
  { "id": "exam-hall-02", "name": "Exam Hall 02", "group": "Exam Halls", "lat": null, "lng": null, "photo": "photos/exam-hall-02.jpg", "note": "" },
  { "id": "exam-hall-old-gym", "name": "Exam Hall - Old Gym", "group": "Exam Halls", "lat": null, "lng": null, "photo": "photos/exam-hall-old-gym.jpg", "note": "" },

  { "id": "gymnasium", "name": "Gymnasium", "group": "Sports", "lat": null, "lng": null, "photo": "photos/gymnasium.jpg", "note": "" },
  { "id": "ground", "name": "Ground", "group": "Sports", "lat": null, "lng": null, "photo": "photos/ground.jpg", "note": "" },

  { "id": "canteen-l", "name": "L Canteen", "group": "Canteens", "lat": null, "lng": null, "photo": "photos/canteen-l.jpg", "note": "" },
  { "id": "canteen-goda", "name": "Goda Canteen", "group": "Canteens", "lat": null, "lng": null, "photo": "photos/canteen-goda.jpg", "note": "" },
  { "id": "canteen-gula", "name": "Gula Canteen", "group": "Canteens", "lat": null, "lng": null, "photo": "photos/canteen-gula.jpg", "note": "" },
  { "id": "canteen-civil", "name": "Civil Canteen", "group": "Canteens", "lat": null, "lng": null, "photo": "photos/canteen-civil.jpg", "note": "" }
];
