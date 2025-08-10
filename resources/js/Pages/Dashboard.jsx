import { Link, Head } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { BriefcaseIcon, TicketIcon, BellIcon, ChartBarIcon, CashIcon } from "@heroicons/react/outline";


export default function Dashboard({ auth }) {
  return (
    <AuthenticatedLayout
      user={auth.user}
      header={<h2 className="font-semibold text-xl text-white leading-tight">Dashboard</h2>}
    >
      <Head title="Dashboard" />

      <div className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white">
        <div className="absolute top-0 right-0 p-6 text-end">
          {auth.user && (
            <>
              {/* Zone des Liens */}
              <div className="space-y-4">
                <div className="flex items-center justify-center">
                  <Link
                    href={route("transactions.index")}
                    className="flex items-center px-6 py-3 bg-white text-indigo-700 rounded-full shadow-lg font-medium hover:bg-gray-100 transition duration-300 ml-4 w-full sm:w-auto"
                  >
                    <BriefcaseIcon className="w-5 h-5 mr-2" />
                    Transactions
                  </Link>
                </div>
                <div className="flex items-center justify-center">
                  <Link
                    href={route("budgets.index")}
                    className="flex items-center px-6 py-3 bg-white text-indigo-700 rounded-full shadow-lg font-medium hover:bg-gray-100 transition duration-300 ml-4 w-full sm:w-auto"
                  >
                    <CashIcon className="w-5 h-5 mr-2" />
                    Budgets
                  </Link>
                </div>
                <div className="flex items-center justify-center">
                  <Link
                    href={route("budget.notifications")}
                    className="flex items-center px-6 py-3 bg-white text-indigo-700 rounded-full shadow-lg font-medium hover:bg-gray-100 transition duration-300 ml-4 w-full sm:w-auto"
                  >
                    <BellIcon className="w-5 h-5 mr-2" />
                    Notifications
                  </Link>
                </div>
                <div className="flex items-center justify-center">
                  <Link
                    href={route("tickets.index")}
                    className="flex items-center px-6 py-3 bg-white text-indigo-700 rounded-full shadow-lg font-medium hover:bg-gray-100 transition duration-300 ml-4 w-full sm:w-auto"
                  >
                    <TicketIcon className="w-5 h-5 mr-2" />
                    Tickets
                  </Link>
                </div>
                <div className="flex items-center justify-center">
                  <Link
                    href={route("transactions.chart")}
                    className="flex items-center px-6 py-3 bg-white text-indigo-700 rounded-full shadow-lg font-medium hover:bg-gray-100 transition duration-300 ml-4 w-full sm:w-auto"
                  >
                    <ChartBarIcon className="w-5 h-5 mr-2" />
                    Diagramme Mensuel
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="text-center mt-16 w-full">
          <h1 className="text-4xl font-extrabold drop-shadow-lg">
          Bienvenue sur votre tableau de bord!
          </h1>
          <p className="mt-4 text-lg font-light">Gérez et suivez vos finances en toute simplicité.</p>
        </div>

        <div className="absolute bottom-4 text-sm text-gray-300">
          &copy; {new Date().getFullYear()} Gestion de Dépenses - Tous droits réservés.
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
