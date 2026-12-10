export const CustomFooter = () => {
  return (
    <div>
      <footer className="font-montserrat border-t py-12 px-4 lg:px-8 mt-16">
        <div className="container mx-auto">        
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
