export default function HomePrompt({ onYes, onNo }) {
    return (
        <div className="card bg-base-200 border border-base-300 shadow-xl w-full max-w-md p-8 text-center gap-6">
            <h1 className="text-3xl font-bold tracking-tight">
                Can I tell you a joke?
            </h1>
            <div className="flex items-center justify-center gap-4">
                <button onClick={onYes} className="btn btn-success min-w-28">
                    Yes
                </button>
                <button onClick={onNo} className="btn btn-error min-w-28">
                    No
                </button>
            </div>
        </div>
    );
}