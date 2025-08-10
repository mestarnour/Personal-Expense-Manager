import React from "react";
import { Chart } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Link } from "@inertiajs/inertia-react"; // Pour lier vers le dashboard

// Initialisation de ChartJS
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function TransactionsChart({ groupedByMonthAndCategory }) {
  if (!groupedByMonthAndCategory || Object.keys(groupedByMonthAndCategory).length === 0) {
    return (
      <div className="p-4 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 text-center text-white rounded-lg shadow-md">
        Aucune donnée disponible pour le mois actuel.
      </div>
    );
  }

  // Simplifier la structure des données
  const labels = Object.keys(groupedByMonthAndCategory);
  const data = {
    labels: labels,
    datasets: [
      {
        label: 'Dépenses par catégorie',
        data: Object.values(groupedByMonthAndCategory),
        backgroundColor: [
          'rgba(255, 99, 132, 0.2)',
          'rgba(54, 162, 235, 0.2)',
          'rgba(255, 206, 86, 0.2)',
          'rgba(75, 192, 192, 0.2)',
          'rgba(153, 102, 255, 0.2)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: (tooltipItem) => {
            return `${tooltipItem.formattedValue} €`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="w-full h-screen bg-gradient-to-r from-blue-300 to-blue-500 flex justify-center items-center">
      <div className="w-3/4 p-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold text-center text-gray-700 mb-4">Dépenses par Catégorie pour Le Mois Courant</h2>
        <Chart type="bar" data={data} options={options} />
        <div className="mt-4 text-center">
          <Link href="/dashboard" className="text-white bg-blue-600 px-6 py-2 rounded-md shadow-md hover:bg-blue-700">
            Retourner au Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
