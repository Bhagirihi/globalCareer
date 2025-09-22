<div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
  {jobs.map((job, idx) => (
    <Card
      key={idx}
      className="p-5 shadow-md hover:shadow-xl transition-shadow rounded-2xl"
      data-aos="fade-up"
    >
      <div className="mb-2 text-xs text-gray-500">{job.date}</div>
      <h3 className="text-xl font-semibold mb-1">{job.title}</h3>
      <div className="text-sm text-gray-600 mb-2">{job.company}</div>
      <div className="flex flex-wrap gap-2 mb-4">
        {job.tags.map((tag, tagIdx) => (
          <Badge key={tagIdx} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-lg">{job.rate}</p>
          <p className="text-sm text-gray-500">{job.location}</p>
        </div>
        <Button size="sm">Details</Button>
      </div>
    </Card>
  ))}
</div>;
