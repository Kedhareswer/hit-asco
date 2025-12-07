import { Layout, GridColumn } from '../components/Layout';
import { Link } from 'react-router-dom';

export const ProjectPage = () => {
  // id is available via useParams if needed later
  // const { id } = useParams();

  return (
    <div className="min-h-screen bg-off-white text-jet-black pb-24">
      <Layout>
        {/* Back Navigation */}
        <div className="col-span-12 flex justify-between mb-8">
            <Link to="/index" className="text-xs text-dim-grey hover:text-jet-black transition-colors">← Back to Index</Link>
            <Link to="/projects" className="text-xs text-dim-grey hover:text-jet-black transition-colors">View All Projects</Link>
        </div>
        
        {/* Project Header */}
        <div className="col-span-12 md:col-span-3 mb-12">
           <h1 className="text-xl font-bold">Project name</h1>
           <p className="text-dim-grey text-sm">Client</p>
        </div>
        
        <div className="col-span-12 md:col-span-3 mb-12 text-dim-grey text-sm">
           2025
        </div>

        <div className="col-span-12 md:col-span-3 text-xs leading-relaxed mb-6 md:mb-0">
           Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </div>
        
        <div className="col-span-12 md:col-span-3 text-xs leading-relaxed mb-12">
           Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </div>

        {/* Bento Grid Images */}
        {/* Row 1: Big Left, Two Small Right */}
        <GridColumn colSpan={6} className="aspect-video bg-dim-grey/30 rounded-sm" />
        <GridColumn colSpan={3} className="aspect-square bg-dim-grey/30 rounded-sm" />
        <GridColumn colSpan={3} className="aspect-square bg-dim-grey/30 rounded-sm" />

        {/* Row 2: Two Medium */}
        <GridColumn colSpan={4} className="aspect-[4/3] bg-dim-grey/30 rounded-sm" />
        <GridColumn colSpan={4} className="aspect-[4/3] bg-dim-grey/30 rounded-sm" />
        <GridColumn colSpan={4} className="aspect-[4/3] bg-dim-grey/30 rounded-sm" />

      </Layout>
    </div>
  );
};
