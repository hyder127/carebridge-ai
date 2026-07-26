import { Outlet } from 'react-router-dom';
import { APP_NAME, APP_TAGLINE } from '../../utils/constants';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 to-blue-800 items-center justify-center p-12">
        <div className="max-w-md text-white">
          <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
            <span className="text-3xl font-bold">+</span>
          </div>
          <h1 className="text-4xl font-bold">{APP_NAME}</h1>
          <p className="mt-3 text-xl text-blue-100">{APP_TAGLINE}</p>
          <p className="mt-6 text-blue-100/80 leading-relaxed">
            Upload your healthcare documents and ask questions in plain language.
            Our AI retrieves answers directly from your documents — for educational
            purposes only.
          </p>
        </div>
      </div>
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-gray-50 p-6 sm:p-12">
        <div className="w-full max-w-md animate-fade-in">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
