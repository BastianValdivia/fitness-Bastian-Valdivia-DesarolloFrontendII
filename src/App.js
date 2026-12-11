import { useEffect, useState } from 'react';
import CartButton from './components/CartButton';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Logo from './components/Logo';
import MyPlan from './components/MyPlan';
import NavMenu from './components/NavMenu';
import NotificationBell from './components/NotificationBell';
import ProductsSection from './components/ProductsSection';
import PromoBanner from './components/PromoBanner';
import Tagline from './components/Tagline';
import WorkoutActions from './components/WorkoutActions';
import WorkoutDetail from './components/WorkoutDetail';
import WorkoutList from './components/WorkoutList';
import { useNotice } from './hooks/useNotice';
import { useWorkoutLog } from './hooks/useWorkoutLog';
import { comingSoonMessage } from './utils/format';
import './App.css';

function App() {
  // Sección activa ("inicio" o "mis-rutinas") y entrenamiento abierto en el detalle (si hay).
  const [section, setSection] = useState('inicio');
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [notice, setNotice] = useNotice();
  const log = useWorkoutLog();

  // Cerrar el detalle vuelve a la sección desde la que se abrió.
  const closeDetail = () => setSelectedWorkout(null);
  const goToSection = (id) => {
    setSection(id);
    setSelectedWorkout(null);
  };
  const showStoreNotice = () => setNotice(comingSoonMessage('La tienda'));

  // Al cambiar de pantalla se vuelve al principio de la página.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [section, selectedWorkout]);

  const renderContent = () => {
    if (selectedWorkout) {
      return (
        <WorkoutDetail workout={selectedWorkout} onBack={closeDetail}>
          <WorkoutActions
            inPlan={log.isInPlan(selectedWorkout.id)}
            completed={log.isCompleted(selectedWorkout.id)}
            onTogglePlan={() => log.togglePlan(selectedWorkout.id)}
            onToggleCompleted={() => log.toggleCompleted(selectedWorkout.id)}
          />
        </WorkoutDetail>
      );
    }

    if (section === 'mis-rutinas') {
      return <MyPlan log={log} onSelect={setSelectedWorkout} onBrowse={() => goToSection('inicio')} />;
    }

    return (
      <>
        <Hero />
        <WorkoutList onSelect={setSelectedWorkout} getStatus={log.getStatus} />
        <PromoBanner onAction={showStoreNotice} />
        <ProductsSection onViewAll={showStoreNotice} />
      </>
    );
  };

  return (
    <div className="app">
      <header className="app-brand">
        <h1 className="app-brand__title">
          <Logo />
        </h1>
      </header>

      <div className="app-topbar">
        <NotificationBell />
        <CartButton onClick={() => setNotice(comingSoonMessage('El carrito'))} />
      </div>

      <NavMenu activeId={section} onNavigate={goToSection} onUnavailable={setNotice} />

      <Tagline className="app-slogan" />

      <main className="app-main">{renderContent()}</main>

      <Footer onNotice={setNotice} />

      {notice && (
        <p className="toast" role="status" data-testid="notice">
          {notice}
        </p>
      )}
    </div>
  );
}

export default App;
