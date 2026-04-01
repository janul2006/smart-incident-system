#  Smart Incident Reporting System

A full-stack web application that allows users to report, visualize, and analyze incidents in real-time using an interactive map interface.

---

##  Project Overview

The **Smart Incident Reporting System** is designed to help users report incidents such as accidents, hazards, or emergencies with precise location data. The system visualizes incidents on a map and provides analytics to identify high-risk areas.

This project demonstrates full-stack development skills using **React, Spring Boot, and MySQL**, along with modern UI and geolocation features.

---

##  Features

###  Incident Management

* Add new incidents with type, description, location, and date
* Store and retrieve data from a MySQL database
* Real-time updates after submission

###  Interactive Map

* Display all incidents on a map using Leaflet
* Clickable markers with incident details
* Select location directly from map

###  Location Features

* Auto-detect user location (Geolocation API)
* Pick location manually using map popup
* Smooth zoom and marker placement

###  Search & Filter

* Filter incidents by type instantly

###  Analytics Dashboard

* Visual representation of incidents using charts
* Helps identify trends and patterns

###  Smart Features

* Detect high-risk areas based on repeated incidents
* Reverse geocoding (location → readable address)

### UI/UX

* Modern responsive UI using Tailwind CSS
* Modal-based map selection
* Smooth animations and transitions

---

##  Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* Axios
* React-Leaflet
* Recharts

### Backend

* Spring Boot
* Spring Data JPA
* Spring Security (configured)
* REST API

### Database

* MySQL

---

##  Project Structure

```text
smart-incident-system/
│
├── backend/
│   └── incident-system/
│       ├── controller/
│       ├── service/
│       ├── repository/
│       ├── model/
│       └── application.properties
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── MapView.jsx
│   │   │   ├── ChartView.jsx
│   │   │   └── LocationPicker.jsx
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   └── services/
│   │       └── api.js
│
└── README.md
```

---

##  Installation & Setup

###  Clone Repository

```bash
git clone https://github.com/your-username/smart-incident-system.git
cd smart-incident-system
```

---

### Backend Setup (Spring Boot)

```bash
cd backend/incident-system
```

Update `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/incident_db
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update
```

Run backend:

```bash
mvn spring-boot:run
```

---

###  Frontend Setup (React)

```bash
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

---

##  Screenshots

* Incident Dashboard UI
* 
 <img width="1465" height="555" alt="image" src="https://github.com/user-attachments/assets/4bbe116a-7825-45d9-b833-a371dfc6a5be" />

* Interactive Map with Markers
* 
<img width="1347" height="511" alt="image" src="https://github.com/user-attachments/assets/79649341-8ee6-4bef-972f-f1c07532cce4" />

* Location Picker Modal
* 
<img width="763" height="610" alt="image" src="https://github.com/user-attachments/assets/e9324c01-4ddc-419d-ad04-25362208698f" />

* Analytics Chart
* 
<img width="1341" height="483" alt="image" src="https://github.com/user-attachments/assets/04984c2f-c370-4ccb-87d6-08b4f717d60c" />


---

##  Key Learning Outcomes

* Full-stack application development
* REST API integration
* Geolocation and map-based UI
* State management in React
* Data visualization techniques
* Debugging and performance optimization

---

##  Future Improvements

* User authentication (JWT)
* Role-based access control
* Incident severity prediction using Machine Learning
* Heatmap visualization for high-risk areas
* Mobile app version

---

##  Contributing

Contributions are welcome! Feel free to fork the project and submit a pull request.

---

##  License

This project is open-source and available under the MIT License.

---

##  Author

Developed by **[Janul Induwara]**

---

⭐ If you like this project, don’t forget to star the repository!
