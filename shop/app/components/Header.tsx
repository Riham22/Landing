const Header = () => {
  return (
    <header className="section-padding py-2.5">
      <div className="container-mky">
        <div className="flex items-end gap-2 py-4">
          <span className="font-logo text-4xl md:text-5xl font-bold leading-[54px] text-foreground">
            MKY<br />COMM
          </span>
          <span className="w-2 h-2 rounded-full bg-secondary mb-2" />
        </div>
      </div>
    </header>
  );
};

export default Header;
