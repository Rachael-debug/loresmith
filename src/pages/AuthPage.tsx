import { IconSword } from "@tabler/icons-react";
import SignupPage from "./SignupPage";

export default function AuthPage() {
    return (
        <>

            <main className="grid grid-cols-1 md:grid-cols-2 max-h-screen">
                <div className="h-screen overflow-y-auto">
                    <div className="flex sticky top-0  items-center gap-2 px-8 pt-4 pb-6 bg-shell-bg border-b border-shell-border">
                        <div className="flex h-6.5 w-6.5 items-center justify-center border border-white/10 text-white/50">
                            <IconSword size={15} />
                        </div>
                        <h1 className="text-sm font-shell-display ">Loresmith</h1>


                    </div>

                    <div className="flex flex-col items-center justify-center p-8 bg-shell-bg">
                        <h1 className="text-xl font-shell-display">Every world needs a keeper</h1>
                        <p className="text-shell-text-secondary font-shell-subbody italic mb-8">...and you are the chosen one</p>
                        <hr className="w-full border-border mb-8" />
                        <SignupPage />
                    </div>
                </div>
                <div>
                    <img src="/map.jpg" alt="map" className="w-full h-40 md:h-screen object-cover rounded-l-3xl" />
                </div>
            </main>
        </>
    )
}