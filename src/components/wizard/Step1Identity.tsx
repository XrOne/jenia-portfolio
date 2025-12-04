<button
    type="button"
    onClick={() => handleDetachVideo(v.id)}
    disabled={attaching}
    className="p-2 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
>
    <Unlink size={18} />
</button>
                            </div >
                        ))}
{
    linkedVideos.length === 0 && (
        <p className="text-gray-500 text-sm italic text-center py-4">Aucune vidéo dans la galerie.</p>
    )
}
                    </div >
                </div >
            </section >
        </div >
    );
};
