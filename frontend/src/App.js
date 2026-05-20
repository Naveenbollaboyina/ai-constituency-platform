import React, { useEffect, useState } from "react";
import axios from "axios";
import logo from "./assets/logo.png";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function App() {

  const [contacts, setContacts] = useState([]);
  const [grievances, setGrievances] = useState([]);
  const [topLeaders, setTopLeaders] = useState([]);
  const [topLeaderGrievances, setTopLeaderGrievances] = useState([]);
  const [selectedAssembly, setSelectedAssembly] = useState("ALL");


  // ======================================================
  // FETCH CONTACTS
  // ======================================================

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/contacts")

      .then((response) => {

        setContacts(response.data || []);
      })

      .catch((error) => {

        console.log(error);
      });

  }, []);


  // ======================================================
  // FETCH GRIEVANCES
  // ======================================================

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/grievances")

      .then((response) => {

        setGrievances(response.data || []);
      })

      .catch((error) => {

        console.log(error);
      });

  }, []);


  // ======================================================
  // FETCH TOP LEADERS
  // ======================================================

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/top-leaders")

      .then((response) => {

        setTopLeaders(response.data || []);
      })

      .catch((error) => {

        console.log(error);
      });

  }, []);


  // ======================================================
  // FETCH TOP LEADER GRIEVANCES
  // ======================================================

  useEffect(() => {

    axios
      .get("http://127.0.0.1:8000/top-leader-grievances")

      .then((response) => {

        setTopLeaderGrievances(
          response.data || []
        );
      })

      .catch((error) => {

        console.log(error);
      });

  }, []);



  // ======================================================
  // FILTER CONTACTS
  // ======================================================

  const filteredContacts =

    selectedAssembly === "ALL"

      ? contacts || []

      : contacts?.filter(

          (contact) =>

            contact.assembly ===
            selectedAssembly
        ) || [];



  // ======================================================
  // FILTER GRIEVANCES
  // ======================================================

  const filteredGrievances =

    selectedAssembly === "ALL"

      ? grievances || []

      : grievances?.filter(

          (grievance) =>

            grievance.assembly ===
            selectedAssembly
        ) || [];



  // ======================================================
  // FILTER TOP LEADER GRIEVANCES
  // ======================================================

  const filteredTopLeaderGrievances =

    selectedAssembly === "ALL"

      ? topLeaderGrievances || []

      : topLeaderGrievances?.filter(

          (grievance) =>

            grievance.assembly ===
            selectedAssembly
        ) || [];



  // ======================================================
  // AI LEADER ANALYTICS
  // ======================================================

  const chartData = {

    labels: topLeaders?.map(
      (leader) => leader.name
    ) || [],

    datasets: [

      {
        label: "AI Leadership Score",

        data: topLeaders?.map(
          (leader) =>
            leader.ai_priority_score
        ) || [],

        backgroundColor: "#007bff"
      }
    ]
  };



  // ======================================================
  // GRIEVANCE HEATMAP
  // ======================================================

  const assemblyStats = {};

  filteredGrievances?.forEach(

    (grievance) => {

      if (
        !assemblyStats[
          grievance.assembly
        ]
      ) {

        assemblyStats[
          grievance.assembly
        ] = 0;
      }

      assemblyStats[
        grievance.assembly
      ] += 1;
    }
  );


  const grievanceChartData = {

    labels: Object.keys(
      assemblyStats
    ),

    datasets: [

      {
        label: "Public Grievances",

        data: Object.values(
          assemblyStats
        ),

        backgroundColor: "#28a745"
      }
    ]
  };



  // ======================================================
  // PUBLIC GRIEVANCE PIE CHART
  // ======================================================

  const escalationStats = {

    LOW: 0,

    MEDIUM: 0,

    HIGH: 0,

    CRITICAL: 0
  };


  filteredGrievances?.forEach(

    (grievance) => {

      const level =

        grievance?.escalation_level
        || "LOW";

      if (
        escalationStats[level]
        !== undefined
      ) {

        escalationStats[level] += 1;
      }
    }
  );


  const pieChartData = {

    labels: Object.keys(
      escalationStats
    ),

    datasets: [

      {
        label: "Escalation Levels",

        data: Object.values(
          escalationStats
        ),

        backgroundColor: [

          "#17a2b8",
          "#ffc107",
          "#fd7e14",
          "#dc3545"
        ]
      }
    ]
  };



  // ======================================================
  // TOP LEADER PIE CHART
  // ======================================================

  const topLeaderEscalationStats = {

    LOW: 0,

    MEDIUM: 0,

    HIGH: 0,

    CRITICAL: 0
  };


  filteredTopLeaderGrievances?.forEach(

    (grievance) => {

      const score =

        grievance?.severity_score || 0;

      if (score >= 85) {

        topLeaderEscalationStats.CRITICAL += 1;
      }

      else if (score >= 70) {

        topLeaderEscalationStats.HIGH += 1;
      }

      else if (score >= 50) {

        topLeaderEscalationStats.MEDIUM += 1;
      }

      else {

        topLeaderEscalationStats.LOW += 1;
      }
    }
  );


  const topLeaderPieChartData = {

    labels: Object.keys(
      topLeaderEscalationStats
    ),

    datasets: [

      {
        label:
          "Top Leader Escalation Levels",

        data: Object.values(
          topLeaderEscalationStats
        ),

        backgroundColor: [

          "#17a2b8",
          "#ffc107",
          "#fd7e14",
          "#dc3545"
        ]
      }
    ]
  };



  return (

    <div
      style={{
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial"
      }}
    >

      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
          marginBottom: "20px"
        }}
      >

        <div>

          <h1>
            AI Constituency Management Dashboard
          </h1>

          <p style={{ color: "gray" }}>
            AI-enabled Political Intelligence Platform
          </p>

        </div>

        <img
          src={logo}
          alt="Logo"
          style={{
            width: "100px",
            height: "100px"
          }}
        />

      </div>



      {/* DASHBOARD */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
          flexWrap: "wrap"
        }}
      >

        <DashboardCard
          title="MP Intervention Required"
          value={filteredContacts.length}
        />

        <DashboardCard
          title="Public Grievances"
          value={filteredGrievances.length}
        />

        <DashboardCard
          title="Top Performing Leaders"
          value={topLeaders.length}
        />

        <DashboardCard
          title="Top Leader Grievances((Office Action Under MP Instructions)"
          value={
            filteredTopLeaderGrievances.length
          }
        />

      </div>



      {/* FILTER */}

      <select

        value={selectedAssembly}

        onChange={(e) => {

          setSelectedAssembly(
            e.target.value
          );
        }}

        style={{
          padding: "10px",
          marginBottom: "20px",
          borderRadius: "5px"
        }}
      >

        <option value="ALL">
          All Assemblies
        </option>

        <option value="Tadikonda">
          Tadikonda
        </option>

        <option value="Mangalagiri">
          Mangalagiri
        </option>

        <option value="Ponnur">
          Ponnur
        </option>

        <option value="Tenali">
          Tenali
        </option>

        <option value="Prathipadu">
          Prathipadu
        </option>

        <option value="Guntur West">
          Guntur West
        </option>

        <option value="Guntur East">
          Guntur East
        </option>

      </select>



      {/* POLITICAL CONTACTS */}

      <Section title="MP Intervention Required">

        {

          filteredContacts?.map(

            (contact) => (

              <InfoCard

                key={contact.id}

                title={contact.name}

                fields={[

                  ["Role", contact.role],

                  ["Assembly", contact.assembly],

                  ["Mandal", contact.mandal],

                  [
                    "AI Priority Score",
                    contact.ai_priority_score
                  ],

                  [
                    "Status",
                    contact.priority_level
                  ]
                ]}
              />

            )
          )
        }

      </Section>



      {/* AI LEADER ANALYTICS */}

      <Section title="AI Leader Analytics">

        <Bar data={chartData} />

      </Section>

      {/* TOP PERFORMING LEADERS DETAILS */}

<Section title="🏆 Top Performing Leaders Details">

{

  topLeaders

    ?.filter(

      (leader) =>

        leader.ai_priority_score >= 86
    )

    ?.map(

      (leader) => (

        <InfoCard

          key={leader.id}

          title={leader.name}

          fields={[

            [
              "Role",
              leader.role
            ],

            [
              "Assembly",
              leader.assembly
            ],

            [
              "AI Leadership Score",
              leader.ai_priority_score
            ],

            [
              "Performance Status",
              "TOP PERFORMING LEADER"
            ]
          ]}

          style={{

            borderLeft:
              "8px solid #28a745",

            backgroundColor:
              "#f3fff3"
          }}
        />
      )
    )
}

</Section>




      {/* HEATMAP */}

      <Section title="Assembly Grievance Heatmap">

        <Bar data={grievanceChartData} />

      </Section>



      {/* PUBLIC GRIEVANCE PIE */}

      <Section title="Public Grievance Escalation Distribution">

        <Pie data={pieChartData} />

      </Section>



      {/* PUBLIC GRIEVANCES */}

      <Section title="Public Grievances">

        {

          filteredGrievances?.map(

            (grievance) => (

              <InfoCard

                key={grievance.id}

                title={grievance.issue}

                fields={[

                  [
                    "Citizen",
                    grievance.citizen_name
                  ],

                  [
                    "Assembly",
                    grievance.assembly
                  ],

                  [
                    "AI Score",
                    grievance.grievance_priority_score
                  ],

                  [
                    "Escalation",
                    grievance.escalation_level
                  ]
                ]}

                style={{
                  borderLeft:
                    "5px solid red"
                }}
              />

            )
          )
        }

      </Section>



      {/* TOP LEADER PIE */}

      <Section title="Top Leader Grievance Escalation Distribution">

        <Pie data={topLeaderPieChartData} />

      </Section>



      {/* TOP LEADER GRIEVANCES */}

      <Section title="🚨 Top Leader Grievances(Office Action Under MP Instructions)">

        {

          filteredTopLeaderGrievances?.map(

            (grievance) => (

              <InfoCard

                key={grievance.id}

                title={
                  grievance.issue ||
                  "Political Issue"
                }

                fields={[

                  [
                    "Leader Name",
                    grievance.leader_name
                  ],

                  [
                    "Designation",
                    grievance.designation
                  ],

                  [
                    "Assembly",
                    grievance.assembly
                  ],

                  [
                    "Severity Score",
                    grievance.severity_score
                  ],

                  [
                    "Escalation",
                    grievance.escalation_level
                  ],

                  [
                    "Mandal Name",
                    grievance.mandal_name || "N/A"
                  ],

                  [
                    "Ward Number",
                    grievance.ward_number || "N/A"
                  ],

                  [
                    "Cluster Number",
                    grievance.cluster_number || "N/A"
                  ]
                ]}

                style={{
                  borderLeft:
                    "8px solid #dc3545",

                  backgroundColor:
                    "#fff5f5"
                }}
              />

            )
          )
        }

      </Section>

    </div>
  );
}



/* COMPONENTS */

const DashboardCard = ({
  title,
  value
}) => (

  <div
    style={{
      backgroundColor: "white",
      padding: "20px",
      width: "250px",
      borderRadius: "10px",
      boxShadow:
        "0 2px 5px rgba(0,0,0,0.1)"
    }}
  >

    <h2>{title}</h2>

    <h1>{value}</h1>

  </div>
);



const Section = ({
  title,
  children
}) => (

  <div
    style={{
      backgroundColor: "white",
      padding: "20px",
      borderRadius: "10px",
      marginBottom: "20px",
      boxShadow:
        "0 2px 5px rgba(0,0,0,0.1)"
    }}
  >

    <h2>{title}</h2>

    {children}

  </div>
);



const InfoCard = ({
  title,
  fields,
  style
}) => (

  <div
    style={{
      backgroundColor: "#fafafa",
      padding: "15px",
      marginBottom: "10px",
      borderRadius: "10px",
      ...style
    }}
  >

    <h3>{title}</h3>

    {

      fields.map(

        ([label, value], idx) => (

          <p key={idx}>

            {label}:
            {" "}

            <strong>

              {value || "N/A"}

            </strong>

          </p>
        )
      )
    }

  </div>
);

export default App;