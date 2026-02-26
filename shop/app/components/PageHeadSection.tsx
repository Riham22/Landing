interface PageHeadProps {
  title: string;
  content: string;
}

const PageHeadSection = ({ title, content }: PageHeadProps) => {
  return (
    <>
      <section className="py-[56px] px-[120px]  flex-column justify-between align-start">
        <div className="title text-[36px] font-bold grid grid-cols-2 ">
          <div>{title}</div>
          <div className="empty"></div>
        </div>
        <div className="content">{content}</div>
      </section>
    </>
  );
};
export default PageHeadSection;
