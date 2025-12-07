import { motion } from 'framer-motion';
import { Layout } from '../components/Layout';
import { Link } from 'react-router-dom';

const menuItems = [
  { label: 'About me', page: '05 — 12', path: '/about' },
  { label: 'Project 1', page: '17 — 26', path: '/project/1' },
  { label: 'Project 2', page: '27 — 35', path: '/project/2' },
  { label: 'Project 3', page: '36 — 46', path: '/project/3' },
  { label: 'Recognition', page: '47 — 49', path: '/recognition' },
  { label: 'Contact', page: '51', path: '/contact' },
];

export const IndexPage = () => {
  return (
    <div className="min-h-screen bg-jet-black text-off-white flex flex-col justify-center">
       <Layout>
          {/* Header */}
          <div className="col-span-12 flex justify-between mb-12 md:mb-24">
             <Link to="/" className="text-xs font-bold hover:text-dim-grey transition-colors">Name</Link>
             <Link to="/projects" className="text-xs text-dim-grey hover:text-off-white transition-colors">Portfolio 2025</Link>
          </div>

          {/* Menu List */}
          <div className="col-span-12 md:col-start-1 md:col-span-12">
            <ul className="space-y-0">
              {menuItems.map((item, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group flex justify-between items-baseline border-b border-charcoal/0 hover:border-charcoal/0 py-1 cursor-pointer"
                >
                  <Link to={item.path} className="w-full flex justify-between items-baseline text-4xl md:text-7xl font-medium tracking-tight hover:text-dim-grey transition-colors">
                    <span>{item.label}</span>
                    <span className="text-2xl md:text-5xl font-light text-dim-grey group-hover:text-off-white transition-colors">
                      {item.page}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
       </Layout>
    </div>
  );
};
