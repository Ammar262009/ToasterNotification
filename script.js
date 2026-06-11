function createToast(config) {
    return function (notification) {
        const container = document.getElementById('toast-container');
        const div = document.createElement('div')
        div.className = `flex items-center gap-3 ${config.theme == 'dark' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-black'} px-4 py-3 rounded-xl shadow-2xl transition-all duration-300 ease-out border border-slate-800`
        div.innerText = notification;
        container.appendChild(div);

        setTimeout(() => {
            div.remove()
        }, config.duration * 1000);
    }
}

const fnc = createToast({
    duration: 3,
    theme: 'dark'
});
const fnc2 = createToast({
    duration: 8,
    theme: 'light'
});



fnc('hello');
fnc('this is jusst another notification');

fnc2("Another notificaiton")