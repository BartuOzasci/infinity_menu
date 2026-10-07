import { useState } from 'react';
import { categories } from './data/menu';
import { Hero } from './components/hero/Hero';
import { Marquee } from './components/hero/Marquee';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { ItemDetailModal } from './components/menu/ItemDetailModal';
import { MenuExplorer } from './components/menu/MenuExplorer';
import { MENU_ANCHOR } from './components/menu/sectionId';
import { TrayBar } from './components/tray/TrayBar';
import { TrayDrawer } from './components/tray/TrayDrawer';
import { totalItemCount } from './utils/menuIndex';

export const App = () => {
  const [openItemId, setOpenItemId] = useState(null);

  return (
    <>
      <Header />
      <main>
        <Hero categoryCount={categories.length} itemCount={totalItemCount} menuAnchor={MENU_ANCHOR} />
        <Marquee />
        <MenuExplorer onOpenItem={setOpenItemId} />
      </main>
      <Footer />

      <TrayBar />
      <TrayDrawer />
      <ItemDetailModal itemId={openItemId} onClose={() => setOpenItemId(null)} />
    </>
  );
};
