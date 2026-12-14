import React, { Component } from 'react';
import glasses from './dataGlasses.json';

// Học viên: Trần Văn Hạnh
const asset = (name) => `${import.meta.env.BASE_URL}glassesImage/${name}`;

function Model({ glass, showInfo = false }) {
  return (
    <div className="relative w-full max-w-[240px] overflow-hidden bg-white shadow-md">
      <img src={asset('model.jpg')} alt="Model" className="block w-full" />
      {glass && <img className="glasses-overlay" src={asset(`v${glass.id}.png`)} alt={glass.name} />}
      {glass && showInfo && (
        <div className="absolute inset-x-0 bottom-0 bg-orange-300/85 p-2 text-xs text-slate-900">
          <h2 className="font-bold text-indigo-800">{glass.name} · ${glass.price}</h2>
          <p className="mt-1">{glass.desc}</p>
        </div>
      )}
    </div>
  );
}

export default class App extends Component {
  // State lưu mẫu kính đang được chọn. Ban đầu chưa chọn kính.
  state = { selectedGlass: null };

  // Khi click, cập nhật state để React render lại giao diện.
  handleSelect = (glass) => {
    this.setState({ selectedGlass: glass });
  };

  render() {
    const { selectedGlass } = this.state;
    return (
      <div className="min-h-screen flex flex-col bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.38),rgba(0,0,0,.38)), url(${asset('background.jpg')})` }}>
        <header className="bg-black/60 py-6 text-center text-xl font-semibold text-white">TRY GLASSES APP ONLINE</header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          <div className="mx-auto grid max-w-3xl grid-cols-2 justify-items-center gap-5 sm:gap-16">
            <Model glass={selectedGlass || glasses[6]} showInfo />
            <Model glass={selectedGlass} />
          </div>
          <section aria-label="Choose glasses" className="mx-auto mt-8 grid max-w-4xl grid-cols-3 gap-3 bg-white/95 p-5 shadow-lg sm:grid-cols-6 sm:gap-4 sm:p-8">
            {glasses.map((glass) => (
              <button key={glass.id} type="button" title={glass.name} aria-label={`Try ${glass.name}`} aria-pressed={selectedGlass?.id === glass.id} onClick={() => this.handleSelect(glass)} className={`flex h-16 items-center justify-center overflow-hidden border bg-white p-1 transition hover:border-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600 ${selectedGlass?.id === glass.id ? 'border-indigo-600 ring-2 ring-indigo-500' : 'border-gray-400'}`}>
                <img src={asset(`g${glass.id}.jpg`)} alt={glass.name} className="h-full w-full object-contain" />
              </button>
            ))}
          </section>
        </main>
        <footer className="mt-auto w-full bg-black/60 py-4 text-center text-white">
  <p className="font-semibold">
    Học viên: Trần Văn Hạnh
  </p>

  <p className="mt-1 text-sm text-gray-300">
    CyberSoft – ReactJS – Buổi 2: State & SetState
  </p>
</footer>
      </div>
    );
  }
}
