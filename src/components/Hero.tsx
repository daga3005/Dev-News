export default function Hero({search, setSearch}){

    return(
         <div className="
                    rounded-3xl 
                    bg-gradient-to-br from-slate-100 to-slate-200 
                    dark:from-slate-900 dark:to-slate-800 
                    p-10 shadow-inner
                  ">
                    <h1 className="text-4xl font-bold tracking-tight">
                      Tu feed de desarrollo
                    </h1>
        
                    <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-xl">
                      Contenido curado según tus filtros, preferencias y nivel.  
                      Mantente al día sin ruido.
                    </p>
        
                    <input
                      type="search"
                      placeholder="Buscar contenido..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      className="
                        mt-6 w-full sm:w-96 text-sm 
                        border border-slate-300 dark:border-slate-700 
                        rounded-xl px-4 py-2 
                        bg-white dark:bg-slate-900 
                        shadow focus:ring-2 focus:ring-blue-500 
                        transition-all
                      "
                    />
                  </div>
    )
}