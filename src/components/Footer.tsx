export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-secondary/5 py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
        <p>GoSlope — каталог горнолыжных курортов России</p>
        <p>
          Данные заполняются вручную. Проверяйте актуальность цен на сайтах
          курортов.
        </p>
      </div>
    </footer>
  );
}