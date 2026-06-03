import { CloudSunRain } from 'lucide-react';
function Header() {


    return (
        <header className='flex justify-between items-center'>
            <div className='flex gap-4 items-center'>
                <div>
                    <CloudSunRain className="size-16 text-white" />
                </div>
                <div >
                    <h1 className="text-3xl font-bold text-white mb-2">Weather App Dashboard</h1>
                    <h3 className="text-md text-gray-300 font-bold">Real-time Weather Updates every 15 seconds for a city of your choice</h3>
                </div>

            </div>
            <div >
                <span className='text-3xl font-bold text-white border-2 border-red-500 p-3 rounded-xl '>🔴 Live </span>
            </div>
        </header>
    )
}

export default Header;


