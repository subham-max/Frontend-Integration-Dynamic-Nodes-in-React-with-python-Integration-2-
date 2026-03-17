// submit.js

import { useStore } from './store';
import Swal from "sweetalert2";

export const SubmitButton = () => {
    const { nodes, edges } = useStore();

const handleSubmit = async () => {
    try {
        const response = await fetch('http://localhost:8000/pipelines/parse', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ nodes, edges }),
        });

        if (!response.ok) {
            throw new Error('Failed to parse pipeline');
        }

        const data = await response.json();

        Swal.fire({
            title: 'Pipeline Summary',
            icon: 'success',
            html: `
                <div style="margin: 10px 0;">
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: #F3F4F6; border-radius: 6px; margin-bottom: 6px;">
                        <span style="color: #4B5563; font-size: 13px;">Nodes</span>
                        <span style="color: #7C3AED; font-size: 16px; font-weight: 600;">${data.num_nodes}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: #F3F4F6; border-radius: 6px; margin-bottom: 6px;">
                        <span style="color: #4B5563; font-size: 13px;">Edges</span>
                        <span style="color: #7C3AED; font-size: 16px; font-weight: 600;">${data.num_edges}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: ${data.is_dag ? '#ECFDF3' : '#FEF2F2'}; border-radius: 6px;">
                        <span style="color: #4B5563; font-size: 13px;">DAG Status</span>
                        <span style="color: ${data.is_dag ? '#10B981' : '#EF4444'}; font-size: 14px; font-weight: 500;">${data.is_dag ? "✓ Valid" : "✗ Invalid"}</span>
                    </div>
                </div>
            `,
            confirmButtonText: 'OK',
            confirmButtonColor: "#7c3aed",
            showCloseButton: true,
            closeButtonHtml: '×',
            width: 320,
            padding: '1rem',
            customClass: {
                popup: 'rounded-lg shadow-lg',
                title: 'text-base font-semibold mb-0',
                confirmButton: 'px-4 py-1.5 text-sm rounded font-medium hover:opacity-90 transition-opacity',
                closeButton: 'text-xl text-gray-400 hover:text-gray-600 transition-colors'
            }
        });

    } catch (error) {
        console.error('Error submitting pipeline:', error);

        Swal.fire({
            title: 'Error',
            text: "Could not process pipeline.",
            icon: "error",
            confirmButtonText: 'Try Again',
            confirmButtonColor: "#ef4444",
            showCancelButton: true,
            cancelButtonText: 'Cancel',
            cancelButtonColor: "#9CA3AF",
            width: 320,
            padding: '1rem',
            customClass: {
                popup: 'rounded-lg shadow-lg',
                title: 'text-base font-semibold mb-0',
                confirmButton: 'px-4 py-1.5 text-sm rounded font-medium hover:opacity-90 transition-opacity',
                cancelButton: 'px-4 py-1.5 text-sm rounded font-medium hover:opacity-90 transition-opacity ml-2'
            }
        });
    }
};

    return (
        <div className="absolute bottom-8 right-8 z-10">
            <button 
                type="button"
                onClick={handleSubmit}
                className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold py-3 px-8 rounded-full shadow-[0_4px_20px_rgba(139,92,246,0.4)] transition-all duration-300 transform hover:scale-105 hover:shadow-[0_8px_30px_rgba(139,92,246,0.6)] focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-[#0B0F19]"
            >
                Run Pipeline
            </button>
        </div>
    );
}
