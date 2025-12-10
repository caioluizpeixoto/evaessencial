
export function AppFooter() {
    return (
        <footer className="w-full py-8 border-t border-border/50 bg-background">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <p className="text-sm text-muted-foreground">
                    Pagamento 100% seguro | Entrega imediata após confirmação
                </p>
                <p className="text-xs text-muted-foreground/50 mt-2">
                    Molde Chic &copy; {new Date().getFullYear()}. Todos os direitos reservados.
                </p>
            </div>
        </footer>
    );
}
